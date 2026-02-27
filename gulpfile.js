const { src, dest, series } = require('gulp')

// Копируем HTML-файлы
function copyHtml() {
    return src('html/**/*.*').pipe(dest('dist/html'))
}

// Копируем CSS-файлы
function copyCss() {
    return src('css/**/*.*').pipe(dest('dist/css'))
}

// Копируем JS-файлы
function copyJs() {
    return src('js/**/*.*').pipe(dest('dist/js'))
}

// Опционально: одна задача, которая запускает все три сразу
exports.build = series(copyHtml, copyCss, copyJs)

// Если хочешь запускать каждую задачу отдельно:
exports.copyHtml = copyHtml
exports.copyCss = copyCss
exports.copyJs = copyJs
