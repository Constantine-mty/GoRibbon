# GO Web Components Lab

一个静态单页 Web，用于集中展示 Gene Ontology 官方
`@geneontology/web-components` 中的全部公开组件：

- `go-annotation-ribbon`
- `go-annotation-ribbon-strips`
- `go-annotation-ribbon-table`
- `go-gocam-viewer`
- `go-gocam-viewer-legend`

页面顶部可以统一修改 `subjects`、`gocam-id`、`color-by` 和
`exclude-protein-binding`，所有示例组件与代码片段会同步更新。

另有一个实际场景页面：

- `ribbon-multigene.html`：只使用 `go-annotation-ribbon`，支持多基因批量输入、
  自动分隔、去重，并把结果同步到 `subjects` 属性。

## 运行

```bash
python3 -m http.server 5173
```

然后打开：

```text
http://localhost:5173/
http://localhost:5173/ribbon-multigene.html
```

页面通过官方包的 CDN 入口加载组件：

```html
<script type="module" src="https://unpkg.com/@geneontology/web-components@1"></script>
```

运行时浏览器需要能访问 `unpkg.com` 和 Gene Ontology API。
