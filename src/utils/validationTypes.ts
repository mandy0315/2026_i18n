type StandardRuleFn = (value: string, param?: number) => boolean
type CustomRuleFn = (value: string, fn: (value: unknown) => boolean) => boolean

export type ValidationParams<
  T extends 'rule' | 'customRule' = 'rule',
  P extends 'singleParam' | 'noParam' = 'noParam',
> = T extends 'customRule'
  ? { customRule: CustomRuleFn; errorMessage: (message: string) => string }
  : P extends 'singleParam'
    ? { rule: StandardRuleFn; errorMessage: (param: number) => string }
    : { rule: StandardRuleFn; errorMessage: string | ((param?: number) => string) }

export type ValidationRule = {
  isRequired: ValidationParams
  minSize: ValidationParams<'rule', 'singleParam'>
  maxSize: ValidationParams<'rule', 'singleParam'>
  isNumber: ValidationParams
  isEmail: ValidationParams
  isLineLink: ValidationParams
  isPhone: ValidationParams
  isURL: ValidationParams
  isCustomRule: ValidationParams<'customRule'>
}

type SimpleRuleKey = Exclude<keyof ValidationRule, 'isCustomRule' | 'minSize' | 'maxSize'>
type ParamRuleKey = 'minSize' | 'maxSize'

export type RuleParam =
  | SimpleRuleKey
  | [ParamRuleKey, number]
  | ['isCustomRule', (value: unknown) => boolean, string?]
