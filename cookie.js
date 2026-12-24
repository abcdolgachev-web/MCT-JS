$(document).ready(function() {
    $('body').ihavecookies({
        title: 'Разрещить сайту принимать Cookie?',
        message: 'На этом сайте используются файлы cookie, соглашаясь вы предоставите возможность принимать файли куки',
        delay: 600,
        link: '#privacy',
        onAccept: function(){},
        uncheckBoxes: true,
        acceptBtnLabel: 'Соглашаюсь',
        moreInfoLabel: 'Больше информации'
    });
});