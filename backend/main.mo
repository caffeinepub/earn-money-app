import List "mo:core/List";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type Task = {
    id : Nat;
    title : Text;
    description : Text;
    reward : Nat;
  };

  type UserAccount = {
    balance : Nat;
    completedTasks : List.List<Nat>;
  };

  public type UserProfile = {
    name : Text;
  };

  let tasks = Map.empty<Nat, Task>();
  let userAccounts = Map.empty<Principal, UserAccount>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextTaskId = 0;

  type LeaderboardEntry = {
    principal : Principal;
    balance : Nat;
  };

  func compareByBalance(entry1 : LeaderboardEntry, entry2 : LeaderboardEntry) : Order.Order {
    Nat.compare(entry2.balance, entry1.balance); // descending sort
  };

  // User profile management

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get their profile");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Task management

  public shared ({ caller }) func createTask(title : Text, description : Text, reward : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create tasks");
    };
    let task : Task = {
      id = nextTaskId;
      title;
      description;
      reward;
    };
    tasks.add(nextTaskId, task);
    nextTaskId += 1;
  };

  public query func getTasks() : async [Task] {
    let arr = tasks.values().toArray();
    arr.sort(func(t1 : Task, t2 : Task) : Order.Order { Text.compare(t1.title, t2.title) });
  };

  public shared ({ caller }) func completeTask(taskId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can complete tasks");
    };
    switch (tasks.get(taskId)) {
      case (null) { Runtime.trap("Task not found") };
      case (?task) {
        let account = switch (userAccounts.get(caller)) {
          case (null) {
            {
              balance = 0;
              completedTasks = List.empty<Nat>();
            };
          };
          case (?existing) { existing };
        };
        var updatedCompletedTasks = List.empty<Nat>();
        for (task in account.completedTasks.values()) {
          updatedCompletedTasks.add(task);
        };
        updatedCompletedTasks.add(taskId);
        let newAccount : UserAccount = {
          balance = account.balance + task.reward;
          completedTasks = updatedCompletedTasks;
        };
        userAccounts.add(caller, newAccount);
      };
    };
  };

  public query ({ caller }) func getBalance() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their balance");
    };
    switch (userAccounts.get(caller)) {
      case (null) { 0 };
      case (?account) { account.balance };
    };
  };

  public query func getLeaderboard() : async [LeaderboardEntry] {
    let entries = List.empty<LeaderboardEntry>();

    for ((principal, account) in userAccounts.entries()) {
      entries.add({
        principal;
        balance = account.balance;
      });
    };

    let arr = entries.toArray();
    let sortedEntries = arr.sort(compareByBalance);
    let size = sortedEntries.size();
    let topCount = if (size < 10) { size } else { 10 };
    sortedEntries.sliceToArray(0, topCount);
  };
};
