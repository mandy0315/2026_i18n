import type { ValidationRule, RuleParam, ValidationParams } from "./validationTypes";
import { ref } from "vue";

/** 驗證規則表單
 * 注意：新增欄位，請到 types.ts -> ValidationRule 型別新增驗證名稱
 */
const validationRules: ValidationRule = {
  // 必填
  isRequired: {
    rule: (value) => value.trim().length > 0,
    errorMessage: "必填欄位，請填入",
  },
  // 字串最小長度
  minSize: {
    rule: (value, min = 1) => typeof min === "number" && value.length >= min,
    errorMessage: (min: number = 3) => `請輸入 ${min} 碼以上文字`,
  },
  // 字串最大長度
  maxSize: {
    rule: (value, max = 10) => typeof max === "number" && value.length <= max,
    errorMessage: (max: number = 3) => `請輸入 ${max} 碼以下文字`,
  },
  // 數字(正、負)
  isNumber: {
    rule: (value) => /^-?\d+$/.test(value),
    errorMessage: "請輸入的數字格式",
  },
  // 信箱
  isEmail: {
    rule: (value) =>
      /^\w+((-\w+)|(\.\w+))*\@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z]+$/.test(
        value,
      ),
    errorMessage: "您輸入的 Email 格式錯誤",
  },
  // line連結
  isLineLink: {
    rule: (value) =>
      /^(https:\/\/line\.me\/ti\/p\/[A-Za-z0-9-_]{10})?$/.test(value),
    errorMessage: "您輸入的 line 連結錯誤",
  },
  // 手機
  isPhone: {
    rule: (value) => /^09\d{8}$/.test(value),
    errorMessage: "您輸入的手機號碼錯誤",
  },
  // 網址
  isURL: {
    rule: (value) =>
      /https:\/\/([\w-]+\.)+[\w-]+(\/[\w- .\/?%&=]*)?/.test(value),
    errorMessage: "您輸入的網址錯誤",
  },
  // 自訂
  isCustomRule: {
    customRule: (value, fn) => fn(value),
    errorMessage: (message: string) => message,
  },
};

type ValueParam = string | number | boolean | null;

/** 驗證方法  */
export const validate = (value: ValueParam, rules: RuleParam[]) => {
  // 值轉換成字串再進行驗證
  const newValue = (value ?? "").toString();

  // 驗證沒有必填項目，且值為空，不進行驗證
  const isRequiredRule = rules.includes("isRequired");
  if (!isRequiredRule && newValue.trim().length === 0) {
    return {
      isValid: true,
      errorMessage: "",
    };
  }

  const isValid = ref(true);
  const errorMessage = ref("");

  for (const rule of rules) {
    // 自訂/常見驗證(有參數)
    if (Array.isArray(rule)) {
      const [ruleName, ruleParams, message] = rule;
      const newRuleName = ruleName as keyof ValidationRule;

      if (newRuleName === "isCustomRule") {
        // 自訂
        const validInfo = validationRules[
          newRuleName
        ] as ValidationParams<"customRule">;
        const param = ruleParams as (value: unknown) => boolean;
        isValid.value = validInfo.customRule(newValue, param);
        if (!isValid.value) {
          errorMessage.value = validInfo.errorMessage(message || "");
          break;
        }
      } else {
        // 常見
        const validInfo = validationRules[newRuleName] as ValidationParams<
          "rule",
          "singleParam"
        >;
        const param = ruleParams as number;
        isValid.value = validInfo.rule(newValue, param);
        if (!isValid.value) {
          errorMessage.value = validInfo.errorMessage(param);
          break;
        }
      }
    } else {
      const newRule = rule as keyof ValidationRule;
      // 常見驗證(沒有參數)
      const validInfo = validationRules[newRule] as ValidationParams;
      isValid.value = validInfo.rule(newValue);
      if (!isValid.value) {
        errorMessage.value = validInfo.errorMessage as string;
        break;
      }
    }
  }

  return {
    isValid: isValid.value,
    errorMessage: errorMessage.value,
  };
};
