exports.pageNotFound = (req, res, next) => {
    res.render('404', {pageTitle: 'Page Not Found', currentPage: '404'});
}