(function () {
	function processRoot(root) {
		if (!root) return;
		var container = document.querySelector('.article-content');
		if (!container) return;

		var items = Array.prototype.slice.call(root.querySelectorAll('[data-interlink-item]'));
		if (items.length === 0) return;

		// Build sections based on direct children: each H2 starts a section.
		var sections = [];
		var currentPs = null;
		var nodes = Array.prototype.slice.call(container.children);
		for (var i = 0; i < nodes.length; i++) {
			var n = nodes[i];
			var tag = (n.tagName || '').toLowerCase();
			if (tag === 'h2') {
				currentPs = [];
				sections.push(currentPs);
				continue;
			}
			if (!currentPs) continue;
			if (tag === 'p') currentPs.push(n);
		}

		// Round-robin insertion points across H2 sections.
		var insertionPoints = [];
		var depth = 0;
		while (insertionPoints.length < items.length) {
			var added = 0;
			for (var s = 0; s < sections.length; s++) {
				var ps = sections[s];
				if (ps && ps.length > depth) {
					insertionPoints.push(ps[depth]);
					added++;
					if (insertionPoints.length >= items.length) break;
				}
			}
			if (added === 0) break;
			depth++;
		}

		var pickCount = Math.min(items.length, insertionPoints.length);
		for (var k = 0; k < pickCount; k++) {
			var p = insertionPoints[k];
			var item = items[k];
			if (p && p.parentNode) p.parentNode.insertBefore(item, p.nextSibling);
		}

		// If not enough insertion points, drop the remainder (do not append at end).
		for (var r = pickCount; r < items.length; r++) {
			items[r].parentNode && items[r].parentNode.removeChild(items[r]);
		}

		root.parentNode && root.parentNode.removeChild(root);
	}

	var roots = Array.prototype.slice.call(document.querySelectorAll('[data-interlink-root]'));
	for (var i = 0; i < roots.length; i++) processRoot(roots[i]);
})();
