class Node {
    constructor(key) {
        this.left = null;
        this.right = null;
        this.val = key;
    }
}

class BST {
    constructor() {
        this.root = null;
    }

    insert(key) {
        if (this.root === null) {
            this.root = new Node(key);
        } else {
            this._insert(key, this.root);
        }
    }

    _insert(key, node) {
        if (key < node.val) {
            if (node.left === null) {
                node.left = new Node(key);
            } else {
                this._insert(key, node.left);
            }
        } else if (key > node.val) {
            if (node.right === null) {
                node.right = new Node(key);
            } else {
                this._insert(key, node.right);
            }
        }
    }

    findMode() {
        let maxCount = 0;
        let mode = null;
        this._findMode(this.root, maxCount, mode);
        return mode;
    }

    _findMode(node, maxCount, mode) {
        if (node === null) {
            return;
        }

        this._findMode(node.left, maxCount, mode);

        let count = 1;
        let temp = node;
        while (temp.right !== null && temp.right.val === node.val) {
            count++;
            temp = temp.right;
        }

        if (count > maxCount) {
            maxCount = count;
            mode = node.val;
        }

        this._findMode(node.right, maxCount, mode);
    }
}

let bst = new BST();
bst.insert(1);
bst.insert(2);
bst.insert(2);
bst.insert(2);
bst.insert(3);
bst.insert(4);
bst.insert(4);
bst.insert(4);

console.log(bst.findMode()); // 4
