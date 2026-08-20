import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "开荒保洁";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "deep_clean",
    description: "开荒保洁：按参数精确计算，返回明确建议。",
    parameters: {"area":{"type":"number","description":"面积㎡，默认90"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const area = Number(a.area || 90);
  const days = area <= 90 ? 1 : area <= 150 ? 2 : 3;
  return { output: { area, cleaning_days: days, tips: ["先吸尘后擦洗（防扬尘二次污染）", "厨房卫生间重点（油污/水垢）", "玻璃门窗最后", "家政开荒约4-6元/㎡"], note: "开荒保洁：装修灰尘大，自己清至少1-2天或请家政（90㎡约400-600元）。先处理残留胶/水泥点。" } };
})(args),
  }));
}

export { apply, inject, name };
