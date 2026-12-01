export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.appendChild(element);
    }
}

export function generateTree(childrenCount, level) {
    const root = document.createElement('div');
    root.classList.add('item_1');

    function buildLevel(parent, currentLevel) {
        if (currentLevel >= level) {
            return;
        }

        const nextLevel = currentLevel + 1;

        for (let i = 0; i < childrenCount; i++) {
            const child = document.createElement('div');
            child.classList.add(`item_${nextLevel}`);
            parent.appendChild(child);

            buildLevel(child, nextLevel);
        }
    }

    buildLevel(root, 1);
    return root;
}

export function replaceNodes() {
    const tree = generateTree(2, 3);
    const levelTwoNodes = tree.querySelectorAll('.item_2');

    levelTwoNodes.forEach((oldNode) => {
        const section = document.createElement('section');
        section.className = oldNode.className;

        while (oldNode.firstChild) {
            section.appendChild(oldNode.firstChild);
        }

        oldNode.replaceWith(section);
    });

    return tree;
}
