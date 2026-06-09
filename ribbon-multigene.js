const DEFAULT_GENES = ["HGNC:11998", "UniProtKB:Q9BYF1", "MGI:1099800"];

const form = document.querySelector("#ribbon-form");
const geneInput = document.querySelector("#gene-input");
const colorBy = document.querySelector("#color-by");
const excludeProteinBinding = document.querySelector("#exclude-protein-binding");
const clearButton = document.querySelector("#clear-button");
const exampleButtons = document.querySelectorAll("[data-example]");
const ribbon = document.querySelector("#multi-gene-ribbon");
const geneCount = document.querySelector("#gene-count");
const geneChips = document.querySelector("#gene-chips");
const status = document.querySelector("#status");

const splitGeneInput = (value) =>
  value
    .split(/[\s,;，；]+/)
    .map((item) => item.trim())
    .filter(Boolean);

const uniqueInOrder = (items) => {
  const seen = new Set();

  return items.filter((item) => {
    const key = item.toUpperCase();
    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
};

const parseGenes = (value) => uniqueInOrder(splitGeneInput(value));

const setStatus = (message, isError = false) => {
  status.textContent = message;
  status.classList.toggle("is-error", isError);
};

const renderChips = (genes) => {
  geneChips.textContent = "";

  genes.forEach((gene) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = gene;
    geneChips.append(chip);
  });
};

const updateRibbon = (genes) => {
  const subjects = genes.join(",");

  ribbon.setAttribute("subjects", subjects);
  ribbon.setAttribute("color-by", colorBy.value);
  ribbon.setAttribute(
    "exclude-protein-binding",
    excludeProteinBinding.checked ? "true" : "false",
  );

  geneInput.value = genes.join("\n");
  geneCount.textContent = `${genes.length} 个基因`;
  renderChips(genes);
  setStatus(`已把 ${genes.length} 个去重后的基因 ID 写入 subjects 属性。`);
};

const submitGenes = () => {
  const genes = parseGenes(geneInput.value);

  if (genes.length === 0) {
    setStatus("请输入至少一个 GO 支持的 gene product ID。", true);
    geneInput.focus();
    return;
  }

  updateRibbon(genes);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  submitGenes();
});

colorBy.addEventListener("change", submitGenes);
excludeProteinBinding.addEventListener("change", submitGenes);

clearButton.addEventListener("click", () => {
  geneInput.value = "";
  geneChips.textContent = "";
  geneCount.textContent = "0 个基因";
  setStatus("输入已清空，GO Ribbon 暂未更新。");
  geneInput.focus();
});

exampleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    geneInput.value = button.dataset.example;
    submitGenes();
  });
});

customElements.whenDefined("go-annotation-ribbon").then(() => {
  setStatus("官方 go-annotation-ribbon 已加载，默认多基因示例正在请求 GO API 数据。");
});

window.addEventListener("error", (event) => {
  if (String(event.message).includes("@geneontology")) {
    setStatus("组件脚本加载失败，请确认当前浏览器可以访问 unpkg CDN。", true);
  }
});

updateRibbon(DEFAULT_GENES);
