
class ArrayQueue {
  constructor(capacity) {
    if (capacity <= 0) throw new Error("Capacity must be > 0");
    this.capacity = capacity;
    this.items = new Array(capacity);
    this.head = 0;  
    this.tail = 0;  
    this.count = 0; 
  }

  isEmpty() {
    return this.count === 0;
  }

  enqueue(element) {
    if (this.count === this.capacity) throw new Error("Queue is full");
    this.items[this.tail] = element;
    this.tail = (this.tail + 1) % this.capacity; 
    this.count++;
  }

  dequeue() {
    if (this.isEmpty()) throw new Error("Queue is empty");
    const front = this.items[this.head];
    this.head = (this.head + 1) % this.capacity;
    this.count--;
    return front;
  }

  peek() {
    if (this.isEmpty()) throw new Error("Queue is empty");
    return this.items[this.head];
  }
}


class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedListQueue {
  constructor() {
    this.head = null; 
    this.tail = null; 
  }

  isEmpty() {
    return this.head === null;
  }

  enqueue(element) {
    const node = new Node(element);
    if (this.isEmpty()) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
  }

  dequeue() {
    if (this.isEmpty()) throw new Error("Queue is empty");
    const front = this.head.value;
    this.head = this.head.next;
    if (!this.head) this.tail = null;
    return front;
  }

  peek() {
    if (this.isEmpty()) throw new Error("Queue is empty");
    return this.head.value;
  }
}

class MinHeapPriorityQueue {
  constructor() {
    this.heap = [];
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  peekMin() {
    if (this.isEmpty()) throw new Error("Priority queue is empty");
    return this.heap[0];
  }

  insert(element) {
    this.heap.push(element);
    let i = this.heap.length - 1;

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.heap[i].priority >= this.heap[parent].priority) break;
      [this.heap[i], this.heap[parent]] = [this.heap[parent], this.heap[i]];
      i = parent;
    }
  }

  extractMin() {
    if (this.isEmpty()) throw new Error("Priority queue is empty");
    const min = this.heap[0];
    const last = this.heap.pop();
    if (!this.isEmpty()) {
      this.heap[0] = last;
      let i = 0;
  
      while (true) {
        let smallest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        if (left < this.heap.length && this.heap[left].priority < this.heap[smallest].priority) {
          smallest = left;
        }
        if (right < this.heap.length && this.heap[right].priority < this.heap[smallest].priority) {
          smallest = right;
        }
        if (smallest === i) break;
        [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
        i = smallest;
      }
    }
    return min;
  }
}

class OrderedArrayPriorityQueue {
  constructor() {
    this.items = [];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  peekMin() {
    if (this.isEmpty()) throw new Error("Priority queue is empty");
    return this.items[this.items.length - 1];
  }

  insert(element) {
    let i = 0;
    while (i < this.items.length && this.items[i].priority > element.priority) {
      i++;
    }
    this.items.splice(i, 0, element);
  }

  extractMin() {
    if (this.isEmpty()) throw new Error("Priority queue is empty");
    return this.items.pop();
  }
}

module.exports = {
  ArrayQueue,
  LinkedListQueue,
  MinHeapPriorityQueue,
  OrderedArrayPriorityQueue,
};