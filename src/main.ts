export interface HandleI18nDataOptions {
  currentLang: string;
  baseUrl: string;
  appName: string;
  isPullBack?: boolean;
  urlObj?: {
    frontEndUrl?: string;
    backEndUrl?: string;
  };
}

export interface I18nDataResult {
  frontEnd: any;
  backMsg: any;
}


export const handleI18nData = async (opt?: HandleI18nDataOptions): Promise<I18nDataResult> => {
  try {
    let {currentLang = 'zh-CN', baseUrl = '/', appName = 'base', isPullBack = false, urlObj = { frontEndUrl: '', backEndUrl: '' }} = opt || {}
    let resultObj= {
      frontEnd: null,
      backMsg: null
    } 

    let frontEndUrl = urlObj?.frontEndUrl || `${baseUrl}web-front-end/i18n/${appName}_${currentLang}.js`
    let backEndUrl = urlObj?.backEndUrl || `${baseUrl}web-back-end/i18n/${appName}_${currentLang}.js`

    // 前端
    const moduleFrontEnd = await import(/* @vite-ignore */ `${frontEndUrl}`)
    resultObj.frontEnd = moduleFrontEnd.default || null

    // 后端资源
    if (isPullBack || urlObj?.backEndUrl) {
      const moduleBackEnd =  await import(/* @vite-ignore */ `${backEndUrl}`)
      resultObj.backMsg = moduleBackEnd.default || null
    }
    return resultObj
  } catch (error) {
    new Error(`语言包加载失败`)
    return null as any
  }
}