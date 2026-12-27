(function () {
  const QQ_NUMBER = "2656190031";
  const downloadBtn = document.getElementById("downloadBtn");
  const copyQqBtn = document.getElementById("copyQqBtn");
  const openQqBtn = document.getElementById("openQqBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // 兼容本地 http / file:// 打开场景
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(input);
    return ok;
  }

  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      showToast("正在请求下载：Down/预览.pdf");
    });
  }

  if (copyQqBtn) {
    copyQqBtn.addEventListener("click", async () => {
      try {
        const ok = await copyText(QQ_NUMBER);
        if (ok) {
          showToast("已复制 QQ 客服号：" + QQ_NUMBER);
          const original = copyQqBtn.textContent;
          copyQqBtn.textContent = "已复制";
          setTimeout(() => {
            copyQqBtn.textContent = original;
          }, 1600);
        } else {
          showToast("复制失败，请手动复制：" + QQ_NUMBER);
        }
      } catch (err) {
        showToast("复制失败，请手动复制：" + QQ_NUMBER);
      }
    });
  }

  if (openQqBtn) {
    openQqBtn.addEventListener("click", () => {
      showToast("正在尝试唤起 QQ（若未弹出请手动添加 " + QQ_NUMBER + "）");
    });
  }
})();
