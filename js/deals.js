function createDeals(dialog) {
  const offers = [
    {
      name: "Laptop",
      subtitle: "Spring Productivity Bundle",
      viName: "Máy tính xách tay",
      viSubtitle: "Bộ sản phẩm khai xuân",
      image: "laptop",
      price: 1299,
      sale: 779,
      code: "SPRING40",
    },
    {
      name: "Wireless Headphones",
      subtitle: "Premium Sound",
      viName: "Tai nghe không dây",
      viSubtitle: "Âm thanh cao cấp",
      image: "headphones",
      price: 199,
      sale: 149,
      code: "SOUND25",
    },
    {
      name: "Camera",
      subtitle: "Capture the New Year",
      viName: "Máy ảnh",
      viSubtitle: "Lưu khoảnh khắc đầu năm",
      image: "camera",
      price: 999,
      sale: 799,
      code: "PHOTO20",
    },
    {
      name: "Smartwatch",
      subtitle: "Lunar Edition",
      viName: "Đồng hồ thông minh",
      viSubtitle: "Phiên bản Tết",
      image: "watch",
      price: 299,
      sale: 239,
      code: "LUNAR20",
    },
    {
      name: "Smartphone",
      subtitle: "New Year Special",
      viName: "Điện thoại",
      viSubtitle: "Ưu đãi đầu năm",
      image: "phone",
      price: 799,
      sale: 559,
      code: "LUCKY30",
    },
  ];
  const template = document.getElementById("deal-template");
  const status = dialog.querySelector('[role="status"]');
  let expanded;
  let copied = false;

  function copyLabel() {
    return copied ? translate("Copied!", "Đã sao chép!") : translate("Copy code", "Sao chép mã");
  }

  function toggleDetails(card, show) {
    expanded = show ? card : null;
    card.querySelector(".deal-details").hidden = !show;
    card.querySelector(".deal-summary").hidden = show;
    copied = false;
    card.querySelector(".deal-copy").textContent = copyLabel();
  }

  async function copyCode(card) {
    const input = card.querySelector("input");
    try {
      await navigator.clipboard.writeText(input.value);
      if (expanded !== card) return;
      copied = true;
      card.querySelector(".deal-copy").textContent = copyLabel();
      status.textContent = translate("Promo code copied.", "Đã sao chép mã ưu đãi.");
    } catch {
      input.select();
      status.textContent = translate(
        "Promo code selected. Copy it from the field.",
        "Mã đã được chọn. Hãy sao chép mã trong ô.",
      );
    }
  }

  function buildCard(offer) {
    const card = template.content.firstElementChild.cloneNode(true);
    card.querySelector("img").src = "images/deals/" + offer.image + ".webp";
    card.querySelector(".deal-discount").textContent = "-" + Math.round(100 * (1 - offer.sale / offer.price)) + "%";
    card.querySelector("s").textContent = formatPrice(offer.price);
    card.querySelector("strong").textContent = formatPrice(offer.sale);
    const saving = formatPrice(offer.price - offer.sale);
    card.querySelector("input").value = offer.code;
    const view = card.querySelector(".deal-view");
    language.onChange(() => {
      card.querySelector("h3").textContent = translate(offer.name, offer.viName);
      card.querySelector(".deal-subtitle").textContent = translate(offer.subtitle, offer.viSubtitle);
      card.querySelector(".deal-saving").textContent = translate(
        "Save " + saving + " with this code",
        "Nhập mã để giảm " + saving,
      );
      card.querySelector("label span").textContent = translate("Promo code", "Mã ưu đãi");
      card.querySelector(".deal-copy").textContent =
        card === expanded ? copyLabel() : translate("Copy code", "Sao chép mã");
      card.querySelector(".deal-back").textContent = translate("Back to deals", "Quay lại ưu đãi");
      view.textContent = translate("View Deal", "Xem ưu đãi");
      view.setAttribute("aria-label", translate("View deal for " + offer.name, "Xem ưu đãi: " + offer.viName));
    });
    card.querySelector(".deal-copy").addEventListener("click", () => copyCode(card));
    card.querySelector(".deal-back").addEventListener("click", () => {
      toggleDetails(card, false);
      view.focus({ preventScroll: true });
    });
    return card;
  }

  const carousel = createCarousel(dialog, offers, {
    buildCard,
    viewItem(card) {
      toggleDetails(card, true);
      card.querySelector(".deal-copy").focus({ preventScroll: true });
    },
    onMove() {
      if (expanded) toggleDetails(expanded, false);
    },
  });
  return createEnvelopePopup(dialog, carousel.reset);
}
