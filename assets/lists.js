/* 列表渲染（首页和「全部」页共用）
   首页限 6 条，超出的折成「…… 查看全部」；全部页不限。 */
(function () {
  var REPO = 'Hinanawi-Momoko/Math-Helpler';
  var CONTENT = 'https://api.github.com/repos/' + REPO + '/contents/';
  var TTL = 10 * 60 * 1000;

  function cached(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (Date.now() - o.t < TTL && Array.isArray(o.items)) return o.items;
    } catch (e) {}
    return null;
  }

  function store(key, items) {
    try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), items: items })); } catch (e) {}
  }

  function getJson(url) {
    return fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) {
        if (r.status === 404) return [];
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (d) { return Array.isArray(d) ? d : []; });
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function emptyLi(text) {
    return el('li', 'file-empty', text);
  }

  function moreRow(section, total) {
    var li = el('li', 'more-row');
    var a = el('a', null, '…… 查看全部 ' + total + ' 条 →');
    a.href = 'all.html?s=' + section;
    li.appendChild(a);
    return li;
  }

  function noteRow(left, label, href, action, actionClass) {
    var li = el('li');
    li.appendChild(el('span', 'note-year', left));

    var title = el('span', 'note-title');
    var a = el('a', null, label);
    a.href = href;
    title.appendChild(a);
    li.appendChild(title);

    var act = el('a', actionClass, action);
    act.href = href;
    if (actionClass === 'note-dl') act.setAttribute('download', '');
    li.appendChild(act);
    return li;
  }

  function human(n) {
    if (n < 1024) return n + ' B';
    if (n < 1048576) return Math.round(n / 1024) + ' KB';
    return (n / 1048576).toFixed(1) + ' MB';
  }

  function badge(name) {
    var ext = (name.split('.').pop() || '').toLowerCase();
    if (ext === name.toLowerCase() || ext.length > 4) return 'FILE';
    return ext.toUpperCase();
  }

  /* ---------------- 闲聊 ---------------- */
  function chatItems() {
    var c = cached('mh-chat-v2');
    if (c) return Promise.resolve(c);
    return getJson(CONTENT + 'chat').then(function (items) {
      var posts = items.filter(function (f) { return f.type === 'file' && /\.md$/i.test(f.name); });
      posts.sort(function (a, b) { return b.name.localeCompare(a.name); });
      store('mh-chat-v2', posts);
      return posts;
    });
  }

  function renderChat(box, limit) {
    chatItems().then(function (posts) {
      box.innerHTML = '';
      if (!posts.length) {
        box.appendChild(emptyLi('还没有内容，往 chat/ 里加一个 .md 试试。'));
        return;
      }
      var shown = limit ? posts.slice(0, limit) : posts;
      shown.forEach(function (f) {
        var date = (f.name.match(/^(\d{4}-\d{2}-\d{2})/) || [])[1] || '';
        var label = f.name.replace(/\.md$/i, '')
          .replace(/^\d{4}-\d{2}-\d{2}-?/, '')
          .replace(/-/g, ' ') || '未命名';
        var href = 'chat.html?f=' + encodeURIComponent(f.name);
        box.appendChild(noteRow(date, label, href, '阅读 →', 'note-dl-link'));
      });
      if (limit && posts.length > limit) box.appendChild(moreRow('chat', posts.length));
    }).catch(function () {
      box.innerHTML = '';
      box.appendChild(emptyLi('闲聊列表没加载出来。'));
    });
  }

  /* ---------------- 文件 ---------------- */
  function fileItems() {
    var c = cached('mh-files-v3');
    if (c) return Promise.resolve(c);

    function fetchDir(url, group) {
      return getJson(url).then(function (items) {
        return items.filter(function (f) { return f.type === 'file'; }).map(function (f) {
          return {
            name: f.name, size: f.size, type: f.type,
            path: (group ? group + '/' : '') + f.name,
            group: group || ''
          };
        });
      }).catch(function () { return []; });
    }

    return getJson(CONTENT + 'files').then(function (top) {
      var files = top.filter(function (i) { return i.type === 'file'; }).map(function (f) {
        return { name: f.name, size: f.size, type: f.type, path: f.path, group: '' };
      });
      var dirs = top.filter(function (i) { return i.type === 'dir'; });
      return Promise.all(dirs.map(function (d) {
        return fetchDir(d.url || (CONTENT + 'files/' + encodeURIComponent(d.name)), 'files/' + d.name);
      })).then(function (nested) {
        var all = files.concat([].concat.apply([], nested));
        store('mh-files-v3', all);
        return all;
      });
    });
  }

  function linkedPaths() {
    var done = {};
    var nodes = document.querySelectorAll('.note-dl[href]');
    for (var i = 0; i < nodes.length; i++) {
      done[decodeURIComponent(nodes[i].getAttribute('href'))] = true;
    }
    return done;
  }

  function renderFiles(box, limit) {
    fileItems().then(function (items) {
      var done = linkedPaths();
      var files = items.filter(function (f) {
        return f.name.charAt(0) !== '.' && !done[f.path];
      });

      files.sort(function (a, b) {
        if (a.group !== b.group) return a.group.localeCompare(b.group, 'zh');
        return a.name.localeCompare(b.name, 'zh');
      });

      box.innerHTML = '';
      if (!files.length) {
        box.style.display = 'none';
        return;
      }
      box.style.display = '';

      var count = 0;
      var currentGroup = null;
      var cut = false;

      for (var i = 0; i < files.length; i++) {
        if (limit && count >= limit) { cut = true; break; }
        var f = files[i];

        if (f.group !== currentGroup) {
          currentGroup = f.group;
          if (currentGroup) box.appendChild(el('li', 'file-group', currentGroup.replace(/^files\//, '') + '/'));
        }

        var li = el('li');
        var row = el('a', 'file-row');
        row.href = f.path.split('/').map(encodeURIComponent).join('/');
        row.setAttribute('download', f.name);

        row.appendChild(el('span', 'file-badge', badge(f.name)));
        row.appendChild(el('span', 'file-name', f.name));
        row.appendChild(el('span', 'file-size', human(f.size)));
        row.appendChild(el('span', 'file-dl', '下载 ↓'));

        li.appendChild(row);
        box.appendChild(li);
        count++;
      }

      if (cut) box.appendChild(moreRow('files', files.length));
    }).catch(function () {
      box.innerHTML = '';
      box.appendChild(emptyLi('文件列表没加载出来。'));
    });
  }

  window.Lists = {
    renderChat: renderChat,
    renderFiles: renderFiles
  };
})();
