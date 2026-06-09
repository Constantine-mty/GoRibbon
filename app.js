const DEFAULTS = {
  subjects: "HGNC:11998",
  gocamId: "gomodel:5b91dbd100001993",
  colorBy: "annotations",
  excludeProteinBinding: true,
};

const GO_SLIMS = "GO:0008150,GO:0003674,GO:0005575";

const form = document.querySelector("#component-form");
const subjectsInput = document.querySelector("#subjects-input");
const gocamInput = document.querySelector("#gocam-input");
const colorInput = document.querySelector("#color-input");
const proteinBindingInput = document.querySelector("#protein-binding-input");
const resetButton = document.querySelector("#reset-button");
const quickPickButtons = document.querySelectorAll("[data-subjects]");
const statusLine = document.querySelector("#status-line");

const subjectsReadout = document.querySelector("#subjects-readout");
const gocamReadout = document.querySelector("#gocam-readout");
const colorReadout = document.querySelector("#color-readout");

const ribbon = document.querySelector("#demo-ribbon");
const strips = document.querySelector("#demo-strips");
const table = document.querySelector("#demo-table");
const gocam = document.querySelector("#demo-gocam");

const codeBlocks = {
  ribbon: document.querySelector("#code-ribbon"),
  strips: document.querySelector("#code-strips"),
  table: document.querySelector("#code-table"),
  gocam: document.querySelector("#code-gocam"),
  legend: document.querySelector("#code-legend"),
};

const normalizeSubjects = (value) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .join(",");

const setStatus = (message, isError = false) => {
  statusLine.textContent = message;
  statusLine.classList.toggle("is-error", isError);
};

const escapeAttribute = (value) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

const formatElement = (tagName, attributes) => {
  const entries = Object.entries(attributes).filter(([, value]) => value !== "");
  const lines = entries.map(
    ([name, value]) => `  ${name}="${escapeAttribute(String(value))}"`,
  );

  if (lines.length === 0) {
    return `<${tagName}></${tagName}>`;
  }

  return `<${tagName}\n${lines.join("\n")}\n></${tagName}>`;
};

const setAttributes = (element, attributes) => {
  Object.entries(attributes).forEach(([name, value]) => {
    if (value === null || value === undefined || value === "") {
      element.removeAttribute(name);
      return;
    }

    element.setAttribute(name, String(value));
  });
};

const syncCode = ({ subjects, gocamId, colorBy, excludeProteinBinding }) => {
  const ribbonAttributes = {
    subjects,
    "color-by": colorBy,
    "exclude-protein-binding": excludeProteinBinding,
    "subject-open-new-tab": "true",
  };

  const tableAttributes = {
    ...ribbonAttributes,
    slims: GO_SLIMS,
  };

  codeBlocks.ribbon.textContent = formatElement(
    "go-annotation-ribbon",
    ribbonAttributes,
  );
  codeBlocks.strips.textContent = formatElement(
    "go-annotation-ribbon-strips",
    ribbonAttributes,
  );
  codeBlocks.table.textContent = formatElement(
    "go-annotation-ribbon-table",
    tableAttributes,
  );
  codeBlocks.gocam.textContent = formatElement("go-gocam-viewer", {
    "gocam-id": gocamId,
  });
  codeBlocks.legend.textContent = formatElement("go-gocam-viewer-legend", {});
};

const applyState = ({
  subjects = subjectsInput.value,
  gocamId = gocamInput.value,
  colorBy = colorInput.value,
  excludeProteinBinding = proteinBindingInput.checked,
} = {}) => {
  const normalizedSubjects = normalizeSubjects(subjects);
  const normalizedGocamId = gocamId.trim();

  if (!normalizedSubjects) {
    setStatus("请至少输入一个 GO 支持的 gene product ID。", true);
    subjectsInput.focus();
    return;
  }

  if (!normalizedGocamId) {
    setStatus("请输入一个 GO-CAM ID。", true);
    gocamInput.focus();
    return;
  }

  subjectsInput.value = normalizedSubjects;
  gocamInput.value = normalizedGocamId;
  colorInput.value = colorBy;
  proteinBindingInput.checked = Boolean(excludeProteinBinding);

  const commonRibbonAttributes = {
    subjects: normalizedSubjects,
    "color-by": colorBy,
    "exclude-protein-binding": String(Boolean(excludeProteinBinding)),
    "subject-open-new-tab": "true",
  };

  setAttributes(ribbon, commonRibbonAttributes);
  setAttributes(strips, commonRibbonAttributes);
  setAttributes(table, {
    ...commonRibbonAttributes,
    slims: GO_SLIMS,
  });
  setAttributes(gocam, {
    "gocam-id": normalizedGocamId,
  });

  subjectsReadout.textContent = normalizedSubjects;
  gocamReadout.textContent = normalizedGocamId;
  colorReadout.textContent = colorBy;

  syncCode({
    subjects: normalizedSubjects,
    gocamId: normalizedGocamId,
    colorBy,
    excludeProteinBinding: String(Boolean(excludeProteinBinding)),
  });

  setStatus(`已更新 5 个组件：${normalizedSubjects} / ${normalizedGocamId}`);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  applyState();
});

resetButton.addEventListener("click", () => {
  applyState(DEFAULTS);
});

quickPickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyState({
      subjects: button.dataset.subjects,
      gocamId: gocamInput.value,
      colorBy: colorInput.value,
      excludeProteinBinding: proteinBindingInput.checked,
    });
  });
});

customElements.whenDefined("go-annotation-ribbon").then(() => {
  setStatus("官方组件脚本已加载，示例组件正在请求 GO API 数据。");
});

window.addEventListener("error", (event) => {
  if (String(event.message).includes("@geneontology")) {
    setStatus("组件脚本加载失败，请确认当前浏览器可以访问 unpkg CDN。", true);
  }
});

applyState(DEFAULTS);
