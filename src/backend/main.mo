import Time "mo:core/Time";

actor {
  public type Step = Text;

  public type Problem = {
    id: Nat;
    problem: Text;
    topic: Text;
    solution: Text;
    steps: [Step];
    timestamp: Int;
  };

  var nextId: Nat = 0;
  var history: [Problem] = [];

  public func saveProblem(problem: Text, topic: Text, solution: Text, steps: [Step]) : async Nat {
    let id = nextId;
    nextId += 1;
    let entry: Problem = {
      id = id;
      problem = problem;
      topic = topic;
      solution = solution;
      steps = steps;
      timestamp = Time.now();
    };
    history := history.concat([entry]);
    id
  };

  public query func getHistory() : async [Problem] {
    history
  };

  public func clearHistory() : async () {
    history := [];
  };

  public func deleteProblem(id: Nat) : async Bool {
    let filtered = history.filter(func(p: Problem) : Bool { p.id != id });
    let changed = filtered.size() != history.size();
    history := filtered;
    changed
  };
}
