const JavaClass = Java.type("java.lang.Class")
const tryGetJavaType = (path) => {
    const javaType = Java.type(path)
    if (!(javaType?.["class"] instanceof JavaClass)) throw new Error(`Java type ${path} not found.`)
    return javaType
}

const ZLoreMod = tryGetJavaType("org.zephy.zlore.ZLore")

register("worldUnload", () => ZLoreMod.unload())
register("gameUnload", () => ZLoreMod.unload())

const toJSArray = (javaList, map = (value) => `${value}`) => {
    const result = []
    for (let i = 0; i < javaList.size(); i++) result.push(map(javaList.get(i)))
    return result
}
const content = (value) => value == undefined ? "" : value
const str = (value) => value == undefined ? "" : `${value}`

export const GetZLore = () => ZLoreMod

export default Lore = {
    insert: function(item, moduleName, lineIndex, newContent, safeMode = true, priority = 0) {
        return ZLoreMod.insert(item, str(moduleName), lineIndex | 0, content(newContent), !!safeMode, priority | 0)
    },

    append: function(item, moduleName, newContent, safeMode = true, priority = 0) {
        return ZLoreMod.append(item, str(moduleName), content(newContent), !!safeMode, priority | 0)
    },
    appendAfterModified: function(item, moduleName, newContent, safeMode = true, priority = 0) {
        return ZLoreMod.appendAfterModified(item, str(moduleName), content(newContent), !!safeMode, priority | 0)
    },
    appendAfterUnmodified: function(item, moduleName, newContent, safeMode = true, priority = 0) {
        return ZLoreMod.appendAfterUnmodified(item, str(moduleName), content(newContent), !!safeMode, priority | 0)
    },

    remove: function(item, moduleName, lineIndex, safeMode = true, priority = 0) {
        return ZLoreMod.removeLine(item, str(moduleName), lineIndex | 0, !!safeMode, priority | 0)
    },
    removeLine: function(item, moduleName, lineIndex, safeMode = true, priority = 0) {
        return ZLoreMod.removeLine(item, str(moduleName), lineIndex | 0, !!safeMode, priority | 0)
    },
    removeLineContent: function(item, moduleName, contentToRemove, formatted, safeMode = true, priority = 0) {
        return ZLoreMod.removeLineContent(item, str(moduleName), str(contentToRemove), !!formatted, !!safeMode, priority | 0)
    },
    removeLineContentRegex: function(item, moduleName, regexString, formatted, safeMode = true, priority = 0) {
        return ZLoreMod.removeLineContentRegex(item, str(moduleName), str(regexString), !!formatted, !!safeMode, priority | 0)
    },
    removeAndInsertRegex: function(item, moduleName, regexString, lineIndex, newContent, formatted, safeMode = true, priority = 0) {
        return ZLoreMod.removeAndInsertRegex(item, str(moduleName), str(regexString), lineIndex | 0, content(newContent), !!formatted, !!safeMode, priority | 0)
    },

    replace: function(item, moduleName, lineIndex, newContent, safeMode = true, priority = 0) {
        return ZLoreMod.replaceLine(item, str(moduleName), lineIndex | 0, content(newContent), !!safeMode, priority | 0)
    },
    replaceLine: function(item, moduleName, lineIndex, newContent, safeMode = true, priority = 0) {
        return ZLoreMod.replaceLine(item, str(moduleName), lineIndex | 0, content(newContent), !!safeMode, priority | 0)
    },
    replaceLineContent: function(item, moduleName, contentToReplace, newContent, formatted, safeMode = true, priority = 0) {
        return ZLoreMod.replaceLineContent(item, str(moduleName), str(contentToReplace), content(newContent), !!formatted, !!safeMode, priority | 0)
    },
    replaceLineContentRegex: function(item, moduleName, regexString, newContent, formatted, safeMode = true, priority = 0) {
        return ZLoreMod.replaceLineContentRegex(item, str(moduleName), str(regexString), content(newContent), !!formatted, !!safeMode, priority | 0)
    },
    replaceWord: function(item, moduleName, contentToReplace, newContent, safeMode = true, priority = 0) {
        return ZLoreMod.replaceWord(item, str(moduleName), str(contentToReplace), content(newContent), !!safeMode, priority | 0)
    },
    replaceOrInsertRegex: function(item, moduleName, regexString, lineIndex, newContent, formatted, safeMode = true, priority = 0) {
        return ZLoreMod.replaceOrInsertRegex(item, str(moduleName), str(regexString), lineIndex | 0, content(newContent), !!formatted, !!safeMode, priority | 0)
    },
    setLore: function(item, moduleName, newContentList, safeMode = true, priority = 0) {
        return ZLoreMod.setLore(item, str(moduleName), content(newContentList), !!safeMode, priority | 0)
    },

    getLore: function(item, formatted = true) {
        return toJSArray(ZLoreMod.getLore(item), (line) => formatted ? `${line.getFormattedText()}` : `${line.getUnformattedText()}`.toLowerCase())
    },
    getProcessedLore: function(item, formatted = true) {
        return toJSArray(ZLoreMod.getProcessedLore(item, !!formatted))
    },
    clearAllLoreChanges: function() {
        ZLoreMod.clearAllLoreChanges()
    },
    clearModuleLoreChanges: function(moduleName) {
        ZLoreMod.clearModuleLoreChanges(str(moduleName))
    },
    clearAllItemLoreChanges: function(item) {
        ZLoreMod.clearAllItemLoreChanges(item)
    },
    clearModuleItemLoreChanges: function(moduleName, item) {
        ZLoreMod.clearModuleItemLoreChanges(str(moduleName), item)
    },
}

export const insert = (item, moduleName, lineIndex, newContent, safeMode = true, priority = 0) => Lore.insert(item, moduleName, lineIndex, newContent, safeMode, priority)
export const append = (item, moduleName, newContent, safeMode = true, priority = 0) => Lore.append(item, moduleName, newContent, safeMode, priority)
export const appendAfterModified = (item, moduleName, newContent, safeMode = true, priority = 0) => Lore.appendAfterModified(item, moduleName, newContent, safeMode, priority)
export const appendAfterUnmodified = (item, moduleName, newContent, safeMode = true, priority = 0) => Lore.appendAfterUnmodified(item, moduleName, newContent, safeMode, priority)
export const remove = (item, moduleName, lineIndex, safeMode = true, priority = 0) => Lore.remove(item, moduleName, lineIndex, safeMode, priority)
export const removeLine = (item, moduleName, lineIndex, safeMode = true, priority = 0) => Lore.removeLine(item, moduleName, lineIndex, safeMode, priority)
export const removeLineContent = (item, moduleName, contentToRemove, formatted, safeMode = true, priority = 0) => Lore.removeLineContent(item, moduleName, contentToRemove, formatted, safeMode, priority)
export const removeLineContentRegex = (item, moduleName, regexString, formatted, safeMode = true, priority = 0) => Lore.removeLineContentRegex(item, moduleName, regexString, formatted, safeMode, priority)
export const removeAndInsertRegex = (item, moduleName, regexString, lineIndex, newContent, formatted, safeMode = true, priority = 0) => Lore.removeAndInsertRegex(item, moduleName, regexString, lineIndex, newContent, formatted, safeMode, priority)
export const replace = (item, moduleName, lineIndex, newContent, safeMode = true, priority = 0) => Lore.replace(item, moduleName, lineIndex, newContent, safeMode, priority)
export const replaceLine = (item, moduleName, lineIndex, newContent, safeMode = true, priority = 0) => Lore.replaceLine(item, moduleName, lineIndex, newContent, safeMode, priority)
export const replaceLineContent = (item, moduleName, contentToReplace, newContent, formatted, safeMode = true, priority = 0) => Lore.replaceLineContent(item, moduleName, contentToReplace, newContent, formatted, safeMode, priority)
export const replaceLineContentRegex = (item, moduleName, regexString, newContent, formatted, safeMode = true, priority = 0) => Lore.replaceLineContentRegex(item, moduleName, regexString, newContent, formatted, safeMode, priority)
export const replaceWord = (item, moduleName, contentToReplace, newContent, safeMode = true, priority = 0) => Lore.replaceWord(item, moduleName, contentToReplace, newContent, safeMode, priority)
export const replaceOrInsertRegex = (item, moduleName, regexString, lineIndex, newContent, formatted, safeMode = true, priority = 0) => Lore.replaceOrInsertRegex(item, moduleName, regexString, lineIndex, newContent, formatted, safeMode, priority)
export const setLore = (item, moduleName, newContentList, safeMode = true, priority = 0) => Lore.setLore(item, moduleName, newContentList, safeMode, priority)
export const getLore = (item, formatted = true) => Lore.getLore(item, formatted)
export const getProcessedLore = (item, formatted = true) => Lore.getProcessedLore(item, formatted)
export const clearAllLoreChanges = () => Lore.clearAllLoreChanges()
export const clearModuleLoreChanges = (moduleName) => Lore.clearModuleLoreChanges(moduleName)
export const clearAllItemLoreChanges = (item) => Lore.clearAllItemLoreChanges(item)
export const clearModuleItemLoreChanges = (moduleName, item) => Lore.clearModuleItemLoreChanges(moduleName, item)
