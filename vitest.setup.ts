import { vi } from "vitest";

vi.mock("dexie", () => {
  class MockTable {
    where() {
      return this;
    }
    equals() {
      return this;
    }
    belowOrEqual() {
      return this;
    }
    toArray() {
      return Promise.resolve([]);
    }
    count() {
      return Promise.resolve(0);
    }
    add() {
      return Promise.resolve();
    }
    bulkAdd() {
      return Promise.resolve();
    }
    update() {
      return Promise.resolve();
    }
    delete() {
      return Promise.resolve();
    }
    get() {
      return Promise.resolve(undefined);
    }
  }

  class MockDexie {
    profiles = new MockTable();
    courses = new MockTable();
    sets = new MockTable();
    materials = new MockTable();
    chunks = new MockTable();
    topics = new MockTable();
    cards = new MockTable();
    reviews = new MockTable();
    quizzes = new MockTable();
    questions = new MockTable();
    attempts = new MockTable();
    answers = new MockTable();
    threads = new MockTable();
    messages = new MockTable();
    lectures = new MockTable();
    segments = new MockTable();
    recaps = new MockTable();
    videos = new MockTable();
    plans = new MockTable();
    planItems = new MockTable();
    events = new MockTable();
    rubrics = new MockTable();
    essays = new MockTable();
    games = new MockTable();
    gameResults = new MockTable();
    roleplays = new MockTable();
    achievements = new MockTable();
    settings = new MockTable();
    subscriptions = new MockTable();

    transaction() {
      return Promise.resolve();
    }
  }

  return { Dexie: MockDexie };
});

vi.mock("dexie-react-hooks", () => ({
  useLiveQuery: (fn: () => Promise<unknown> | unknown) => {
    const result = fn();
    return Promise.resolve(result).then((v) => v);
  },
}));

Object.defineProperty(globalThis, "crypto", {
  value: {
    randomUUID: () => "test-uuid-" + Math.random().toString(36).slice(2),
  },
  configurable: true,
});