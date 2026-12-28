"use strict";

// Adapted from the course gallery's upDate / unDo pattern.
const featuredImage = document.getElementById("featured-image");
const viewTitle = document.getElementById("view-title");
const viewRegion = document.getElementById("view-region");
const viewNumber = document.getElementById("view-number");
const previews = document.querySelectorAll(".preview");
const original = {
  src: featuredImage.getAttribute("src"),
  alt: featuredImage.alt,
  title: viewTitle.textContent,
  region: viewRegion.textContent,
  number: viewNumber.textContent
};

let hovered = null;
let focused = null;
let displayed = null;

function upDate(previewPic) {
  const image = previewPic.querySelector("img");
  featuredImage.src = image.getAttribute("src");
  featuredImage.alt = image.alt;
  viewTitle.textContent = previewPic.dataset.title;
  viewRegion.textContent = previewPic.dataset.region;
  const index = Array.from(previews).indexOf(previewPic) + 1;
  viewNumber.textContent = String(index).padStart(2, "0") + " / 06 · Preview";
  displayed = previewPic;
}

function unDo() {
  featuredImage.src = original.src;
  featuredImage.alt = original.alt;
  viewTitle.textContent = original.title;
  viewRegion.textContent = original.region;
  viewNumber.textContent = original.number;
  displayed = null;
}

function refreshPreview() {
  // Keep keyboard focus visible when the pointer leaves a photograph.
  const current = hovered || focused;
  if (current === displayed) return;
  if (current) upDate(current);
  else unDo();
}

function addTabFocus() {
  console.log("Gallery loaded: adding keyboard focus to photographs.");
  for (let i = 0; i < previews.length; i++) {
    const figure = previews[i];
    figure.setAttribute("tabindex", "0");

    figure.addEventListener("mouseover", function () {
      hovered = figure;
      refreshPreview();
    });
    figure.addEventListener("mouseleave", function () {
      if (hovered === figure) hovered = null;
      refreshPreview();
    });
    figure.addEventListener("focus", function () {
      focused = figure;
      refreshPreview();
    });
    figure.addEventListener("blur", function () {
      if (focused === figure) focused = null;
      refreshPreview();
    });
    // Touch users can tap a photograph to focus its preview.
    figure.addEventListener("click", function () {
      figure.focus();
    });
  }
}

window.addEventListener("load", addTabFocus);
