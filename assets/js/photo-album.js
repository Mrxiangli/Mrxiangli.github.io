(function () {
  "use strict";
  var container = document.getElementById("gallery-container");
  var config = JSON.parse(document.getElementById("photo-album-config").textContent);
  var header = document.querySelector(".page__inner-wrap header");
  if (header) {
    header.classList.add("photo-album-header");
    var back = document.createElement("a");
    back.href = config.galleryUrl + "?return=1";
    back.className = "travel-control";
    back.innerHTML = '<span class="lang-en">← Back to Gallery</span><span class="lang-zh">← 返回相册列表</span>';
    header.appendChild(back);
  }

  function normalize(path) { return path.replace(/^\/+|\/+$/g, "").toLowerCase(); }
  function assetUrl(path) { return config.baseUrl + "/" + path.replace(/^\/+/, ""); }
  function message(en, zh) {
    container.replaceChildren();
    var p = document.createElement("p");
    [["lang-en", en], ["lang-zh", zh]].forEach(function (entry) {
      var span = document.createElement("span");
      span.className = entry[0];
      span.textContent = entry[1];
      p.appendChild(span);
    });
    container.appendChild(p);
    container.setAttribute("aria-busy", "false");
  }

  var folder = config.folder || new URLSearchParams(window.location.search).get("folder");
  if (!folder) { message("Choose an album from the gallery.", "请从相册列表中选择相册。"); return; }
  var target = normalize(folder);
  var album = config.albums.find(function (entry) {
    var albumFolder = new URL(entry.link, window.location.href).searchParams.get("folder");
    return albumFolder && normalize(albumFolder) === target;
  });
  var title = album ? album.title : target.split("/").pop().replace(/_/g, " ").replace(/\b\w/g, function (letter) { return letter.toUpperCase(); });
  var titleEl = document.querySelector(".page__title");
  if (titleEl && !config.folder) titleEl.textContent = title;
  if (!config.folder) document.title = title + " — Photography & Life";

  function enableViewer(links) {
    var dialog = document.getElementById("photo-viewer");
    if (!dialog.showModal) return;
    var image = dialog.querySelector("img");
    var current;
    function show(index) {
      current = (index + links.length) % links.length;
      var link = links[current];
      image.alt = link.querySelector("img").alt;
      image.src = link.href;
      dialog.querySelector(".viewer-original").href = link.href;
      dialog.querySelector("#photo-number").textContent = (current + 1) + " / " + links.length;
    }
    links.forEach(function (link, index) {
      link.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        show(index);
        dialog.showModal();
      });
    });
    dialog.querySelector(".viewer-previous").addEventListener("click", function () { show(current - 1); });
    dialog.querySelector(".viewer-next").addEventListener("click", function () { show(current + 1); });
    dialog.querySelector(".viewer-close").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  fetch(config.photosUrl)
    .then(function (response) {
      if (!response.ok) throw new Error("Photo list unavailable");
      return response.json();
    })
    .then(function (data) {
      var photos = data.filter(function (photo) {
        return photo.path && normalize(photo.path).startsWith(target + "/");
      });
      if (!photos.length) { message("No photos in this album yet.", "此相册暂无照片。"); return; }
      var fragment = document.createDocumentFragment();
      photos.forEach(function (photo, index) {
        var card = document.createElement("div");
        card.className = "photo";
        var link = document.createElement("a");
        link.href = assetUrl(photo.path);
        link.className = "gallery-link";
        var img = document.createElement("img");
        img.alt = title + " — " + (index + 1);
        img.loading = "lazy";
        img.decoding = "async";
        var preview = photo.preview;
        if (preview && preview.sources && preview.sources.length) {
          img.width = preview.width;
          img.height = preview.height;
          img.sizes = "(max-width: 600px) calc(100vw - 40px), (max-width: 900px) calc(50vw - 38px), (min-width: 1280px) 396px, calc(33.333vw - 31px)";
          img.srcset = preview.sources.map(function (source) { return assetUrl(source.path) + " " + source.width + "w"; }).join(", ");
          img.src = assetUrl(preview.sources[0].path);
          // A missing generated preview should never hide the original photo.
          img.addEventListener("error", function () { img.removeAttribute("srcset"); img.src = link.href; }, { once: true });
        } else {
          img.src = link.href;
        }
        link.appendChild(img);
        card.appendChild(link);
        fragment.appendChild(card);
      });
      container.replaceChildren(fragment);
      container.setAttribute("aria-busy", "false");
      enableViewer(container.querySelectorAll(".gallery-link"));
    })
    .catch(function () { message("Photos could not load. Please refresh to try again.", "照片加载失败，请刷新重试。"); });
}());
