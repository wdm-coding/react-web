/**
 * 校验中国居民身份证号
 * @param {string} id 身份证号
 * @returns {{valid: boolean, message: string}}
 */
export type ValidateResult = { valid: boolean; message: string }

export const validateIdNumber = (id?: string): ValidateResult => {
  if (!id) return { valid: false, message: '请输入身份证号' }

  const value = String(id).trim()

  // 1. 15位身份证（老版）
  if (/^\d{15}$/.test(value)) {
    return { valid: true, message: '' }
  }

  // 2. 18位身份证格式校验
  if (!/^\d{17}[\dXx]$/.test(value)) {
    return { valid: false, message: '身份证号格式不正确' }
  }

  // 3. 出生日期校验
  const year = parseInt(value.substring(6, 10), 10)
  const month = parseInt(value.substring(10, 12), 10)
  const day = parseInt(value.substring(12, 14), 10)
  const date = new Date(year, month - 1, day)

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return { valid: false, message: '身份证号中的出生日期无效' }
  }

  // 4. 校验码验证（ISO 7064:1983.MOD 11-2）
  // const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
  // const checkCodes = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2']

  // let sum = 0
  // for (let i = 0; i < 17; i++) {
  //   sum += parseInt(value[i], 10) * weights[i]
  // }

  // const expectedCheckCode = checkCodes[sum % 11]
  // const actualCheckCode = value[17].toUpperCase()

  // if (expectedCheckCode !== actualCheckCode) {
  //   return { valid: false, message: '身份证号校验位错误，请检查是否输入有误' }
  // }

  return { valid: true, message: '' }
}
