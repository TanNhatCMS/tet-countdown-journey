function createProducts(dialog) {
  const products = [
    {
      name: "Wireless Headphones",
      viName: "Tai nghe không dây",
      image: "headphones",
      price: 199,
      description: "Soft ivory cushions and brushed gold earcups. Includes a travel case and USB-C charging cable.",
      viDescription: "Đệm tai màu ngà mềm mại, ốp ngoài ánh vàng phay xước. Kèm hộp đựng và cáp sạc USB-C.",
    },
    {
      name: "Luxury Perfume",
      viName: "Nước hoa cao cấp",
      image: "perfume",
      price: 149,
      description:
        "A delicate blend of peach blossom, jasmine and white musk. 50 ml eau de parfum in a ribboned gift box.",
      viDescription: "Hương hoa đào, nhài và xạ hương trắng. Nước hoa Eau de Parfum 50 ml kèm hộp quà thắt nơ.",
    },
    {
      name: "Scarlet Handbag",
      viName: "Túi xách đỏ",
      image: "bag",
      price: 129,
      description:
        "A structured red handbag with a floral silk scarf, polished gold clasp and removable shoulder strap.",
      viDescription: "Túi da đỏ dáng đứng, điểm khăn lụa hoa và khóa màu vàng. Dây đeo vai có thể tháo rời.",
    },
    {
      name: "Classic Watch",
      viName: "Đồng hồ cổ điển",
      image: "watch",
      price: 179,
      description: "An ivory dial framed in gold, with a burgundy leather strap. Presented on a velvet cushion.",
      viDescription: "Mặt đồng hồ màu ngà viền vàng, dây da vân cá sấu màu đỏ rượu. Kèm gối nhung trưng bày.",
    },
    {
      name: "Premium Tea Gift Set",
      viName: "Bộ quà tặng trà",
      image: "tea",
      price: 89,
      description: "A floral porcelain teapot, two matching cups and fragrant green tea in a keepsake tin.",
      viDescription: "Một ấm sứ họa tiết hoa, hai tách đồng bộ và hộp trà xanh thơm dịu.",
    },
    {
      name: "Blossom Silk Scarf",
      viName: "Khăn lụa hoa đào",
      image: "scarf",
      price: 69,
      description: "A soft ivory silk square edged in red and gold, patterned with spring blossoms. 70 × 70 cm.",
      viDescription: "Khăn lụa vuông màu ngà, viền đỏ vàng và họa tiết hoa xuân. Kích thước 70 × 70 cm.",
    },
  ];
  const template = document.getElementById("product-template");
  const grid = dialog.querySelector(".product-grid");
  const info = dialog.querySelector(".product-info");
  const browse = dialog.querySelector(".product-browse");
  const slides = dialog.querySelectorAll(".deals-track, .deals-dots, .deals-prev, .deals-next");
  let source;
  let selected;

  function fill(element, item) {
    element.querySelector("img").src = "images/products/" + item.image + ".webp";
    element.querySelector("strong").textContent = formatPrice(item.price);
  }

  function localizeView() {
    browse.querySelector("span").textContent = !slides[0].hidden
      ? translate("Browse All Products", "Xem tất cả sản phẩm")
      : !info.hidden && grid.contains(source)
        ? translate("All Products", "Tất cả sản phẩm")
        : translate("Featured Products", "Sản phẩm nổi bật");
    if (!info.hidden && selected) {
      info.querySelector("h3").textContent = translate(selected.name, selected.viName);
      info.querySelector("p").textContent = translate(selected.description, selected.viDescription);
    }
  }
  language.onChange(localizeView);

  function display(view) {
    slides.forEach(element => {
      element.hidden = view !== "featured";
    });
    grid.hidden = view !== "all";
    info.hidden = view !== "details";
    browse.classList.toggle("is-back", view !== "featured");
    localizeView();
  }

  function details(item, button) {
    source = button;
    selected = item;
    fill(info, item);
    display("details");
    info.querySelector("h3").focus({ preventScroll: true });
  }

  const carousel = createCarousel(dialog, products.slice(0, 5), {
    buildCard(item) {
      const card = template.content.firstElementChild.cloneNode(true);
      fill(card, item);
      const view = card.querySelector(".deal-view");
      language.onChange(() => {
        card.querySelector("h3").textContent = translate(item.name, item.viName);
        view.textContent = translate("View Product", "Xem sản phẩm");
        view.setAttribute("aria-label", translate("View product: " + item.name, "Xem sản phẩm: " + item.viName));
      });
      return card;
    },
    viewItem(card, item) {
      details(item, card.querySelector(".deal-view"));
    },
  });

  products.forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = '<img alt="" draggable="false"><span></span><strong></strong>';
    fill(button, item);
    language.onChange(() => {
      button.querySelector("span").textContent = translate(item.name, item.viName);
    });
    button.addEventListener("click", () => details(item, button));
    grid.append(button);
  });

  browse.addEventListener("click", () => {
    if (!info.hidden) {
      display(grid.contains(source) ? "all" : "featured");
      source.focus({ preventScroll: true });
    } else if (grid.hidden) {
      display("all");
      grid.firstElementChild.focus({ preventScroll: true });
    } else {
      display("featured");
    }
  });

  return createEnvelopePopup(dialog, () => {
    display("featured");
    carousel.reset();
  });
}
