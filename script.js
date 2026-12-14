
$(document).ready(function () {

    // =========================
    // 1. LANGUAGE SYSTEM
    // =========================

    const translations = {

        uz: {
            navHome: "Bosh sahifa",
            navAbout: "Biz haqimizda",
            navCourses: "Kurslar",
            navTeachers: "Instruktorlar",
            navContact: "Aloqa",
            navButton: "Ro‘yxatdan o‘tish",

            heroLabel: "ISHONCHLI TA'LIM • XAVFSIZ HAYDOV",
            heroTitle: "Yo‘llarda ishonch bilan <span>harakatlaning.</span>",
            heroDescription: "Professional instruktorlar bilan haydovchilikni o‘rganing. Biz bilan yo‘llarda mustaqil va ishonchli harakatlanishni boshlang.",
            heroButton: "Kursga yozilish",
            heroMore: "Kurslarni ko‘rish",

            stat1: "Yillik tajriba",
            stat2: "O‘quvchilar",
            stat3: "Professional instruktor",

            badgeTitle: "Xavfsiz haydov",
            badgeText: "Bizning ustuvor maqsadimiz",

            aboutLabel: "BIZNING AFZALLIKLARIMIZ",
            aboutTitle: "Nega aynan DRIVE ACADEMY?",
            aboutDescription: "Sifatli ta'lim va professional yondashuv orqali haydovchilikni osonroq o‘rganing.",

            adv1Title: "Tajribali instruktorlar",
            adv1Text: "Malakali mutaxassislar bilan individual mashg‘ulotlar.",
            adv2Title: "Zamonaviy avtomobillar",
            adv2Text: "Amaliy mashg‘ulotlar uchun qulay avtomobillar.",
            adv3Title: "Nazariy bilimlar",
            adv3Text: "Yo‘l harakati qoidalarini puxta o‘rganish.",
            adv4Title: "Qulay jadval",
            adv4Text: "Mashg‘ulot vaqtlarini kelishib olish imkoniyati.",

            courseLabel: "TA'LIM YO‘NALISHLARI",
            courseTitle: "Haydovchilik kurslari",
            courseDescription: "O‘zingizga mos haydovchilik toifasini tanlang.",

            courseB: "Yengil avtomobillar",
            courseBText: "Yengil avtomobillarni boshqarish bo‘yicha nazariy va amaliy mashg‘ulotlar.",
            courseC: "Yuk avtomobillari",
            courseCText: "Yuk avtomobillarini boshqarish bo‘yicha nazariy va amaliy ta'lim.",
            courseD: "Yo‘lovchi transporti",
            courseDText: "Yo‘lovchi tashish transport vositalarini boshqarish bo‘yicha ta'lim.",
            courseA: "Mototsikllar",
            courseAText: "Mototsikl boshqarish asoslari va xavfsizlik qoidalari.",
            courseMore: "Batafsil",

            teacherLabel: "BIZNING JAMOA",
            teacherTitle: "Professional instruktorlar",
            teacherDescription: "Sizning ta'limingiz uchun mas'uliyatli mutaxassislar.",
            teacherSoon: "Instruktorlar bilan tanishing",
            teacherSoonText: "Instruktorlarimiz haqidagi ma'lumotlar tez orada joylanadi.",

            registerLabel: "BIZ BILAN BOG‘LANING",
            registerTitle: "Haydovchilik sari birinchi qadamingizni qo‘ying!",
            registerDescription: "Ariza qoldiring. Biz siz bilan bog‘lanib, kurslar haqida batafsil ma'lumot beramiz.",

            formTitle: "Kursga yozilish",
            formName: "Ism va familiyangiz",
            formCategory: "Toifani tanlang",
            formButton: "Ariza yuborish",

            footerText: "Ishonchli haydovchilarni tayyorlash — bizning maqsadimiz.",
            footerContact: "Aloqa",
            footerAddress: "O‘zbekiston",
            footerSocial: "Ijtimoiy tarmoqlar",
            copyright: "Barcha huquqlar himoyalangan.",

            success: "Ma'lumotlaringiz tekshirildi! Hozircha ariza demo rejimida. Haqiqiy yuborish uchun server kerak."
        },

        ru: {
            navHome: "Главная",
            navAbout: "О нас",
            navCourses: "Курсы",
            navTeachers: "Инструкторы",
            navContact: "Контакты",
            navButton: "Записаться",

            heroLabel: "КАЧЕСТВЕННОЕ ОБУЧЕНИЕ • БЕЗОПАСНОЕ ВОЖДЕНИЕ",
            heroTitle: "Уверенно <span>двигайтесь по дорогам.</span>",
            heroDescription: "Изучайте вождение с профессиональными инструкторами. Начните уверенно управлять автомобилем вместе с нами.",
            heroButton: "Записаться на курс",
            heroMore: "Посмотреть курсы",

            stat1: "Лет опыта",
            stat2: "Учеников",
            stat3: "Профессиональных инструкторов",

            badgeTitle: "Безопасное вождение",
            badgeText: "Наш главный приоритет",

            aboutLabel: "НАШИ ПРЕИМУЩЕСТВА",
            aboutTitle: "Почему именно DRIVE ACADEMY?",
            aboutDescription: "Изучайте вождение с помощью качественного обучения и профессионального подхода.",

            adv1Title: "Опытные инструкторы",
            adv1Text: "Индивидуальные занятия с квалифицированными специалистами.",
            adv2Title: "Современные автомобили",
            adv2Text: "Удобные автомобили для практических занятий.",
            adv3Title: "Теоретические знания",
            adv3Text: "Тщательное изучение правил дорожного движения.",
            adv4Title: "Удобное расписание",
            adv4Text: "Возможность согласовать время занятий.",

            courseLabel: "НАПРАВЛЕНИЯ ОБУЧЕНИЯ",
            courseTitle: "Курсы вождения",
            courseDescription: "Выберите подходящую категорию водительских прав.",

            courseB: "Легковые автомобили",
            courseBText: "Теоретические и практические занятия по управлению легковыми автомобилями.",
            courseC: "Грузовые автомобили",
            courseCText: "Теоретическое и практическое обучение управлению грузовыми автомобилями.",
            courseD: "Пассажирский транспорт",
            courseDText: "Обучение управлению пассажирским транспортом.",
            courseA: "Мотоциклы",
            courseAText: "Основы управления мотоциклом и правила безопасности.",
            courseMore: "Подробнее",

            teacherLabel: "НАША КОМАНДА",
            teacherTitle: "Профессиональные инструкторы",
            teacherDescription: "Специалисты, ответственные за ваше обучение.",
            teacherSoon: "Познакомьтесь с инструкторами",
            teacherSoonText: "Информация об инструкторах появится в ближайшее время.",

            registerLabel: "СВЯЖИТЕСЬ С НАМИ",
            registerTitle: "Сделайте первый шаг к вождению!",
            registerDescription: "Оставьте заявку. Мы свяжемся с вами и расскажем подробнее о курсах.",

            formTitle: "Запись на курс",
            formName: "Ваше имя и фамилия",
            formCategory: "Выберите категорию",
            formButton: "Отправить заявку",

            footerText: "Подготовка уверенных водителей — наша цель.",
            footerContact: "Контакты",
            footerAddress: "Узбекистан",
            footerSocial: "Социальные сети",
            copyright: "Все права защищены.",

            success: "Данные проверены! Сейчас заявка работает в демо-режиме. Для реальной отправки нужен сервер."
        },

        en: {
            navHome: "Home",
            navAbout: "About Us",
            navCourses: "Courses",
            navTeachers: "Instructors",
            navContact: "Contact",
            navButton: "Register Now",

            heroLabel: "QUALITY EDUCATION • SAFE DRIVING",
            heroTitle: "Drive with <span>confidence.</span>",
            heroDescription: "Learn to drive with professional instructors. Start your journey towards confident and independent driving with us.",
            heroButton: "Join a Course",
            heroMore: "Explore Courses",

            stat1: "Years of experience",
            stat2: "Students",
            stat3: "Professional instructors",

            badgeTitle: "Safe Driving",
            badgeText: "Our top priority",

            aboutLabel: "OUR ADVANTAGES",
            aboutTitle: "Why DRIVE ACADEMY?",
            aboutDescription: "Learn driving more easily with quality education and a professional approach.",

            adv1Title: "Experienced Instructors",
            adv1Text: "Individual lessons with qualified professionals.",
            adv2Title: "Modern Vehicles",
            adv2Text: "Comfortable vehicles for practical training.",
            adv3Title: "Theoretical Knowledge",
            adv3Text: "Thorough study of traffic regulations.",
            adv4Title: "Flexible Schedule",
            adv4Text: "Choose convenient lesson times.",

            courseLabel: "TRAINING PROGRAMS",
            courseTitle: "Driving Courses",
            courseDescription: "Choose the driving category that suits you.",

            courseB: "Passenger Cars",
            courseBText: "Theoretical and practical lessons in passenger car driving.",
            courseC: "Heavy Vehicles",
            courseCText: "Theoretical and practical training for heavy vehicles.",
            courseD: "Passenger Transport",
            courseDText: "Training in operating passenger transport vehicles.",
            courseA: "Motorcycles",
            courseAText: "Motorcycle riding basics and safety rules.",
            courseMore: "Learn More",

            teacherLabel: "OUR TEAM",
            teacherTitle: "Professional Instructors",
            teacherDescription: "Dedicated professionals responsible for your training.",
            teacherSoon: "Meet Our Instructors",
            teacherSoonText: "Information about our instructors will be available soon.",

            registerLabel: "GET IN TOUCH",
            registerTitle: "Take your first step towards driving!",
            registerDescription: "Leave an application. We will contact you and provide more information about our courses.",

            formTitle: "Course Registration",
            formName: "Your full name",
            formCategory: "Select a category",
            formButton: "Submit Application",

            footerText: "Training confident drivers is our mission.",
            footerContact: "Contact",
            footerAddress: "Uzbekistan",
            footerSocial: "Social Media",
            copyright: "All rights reserved.",

            success: "Your information has been validated! This is currently a demo form. A server is required for real submissions."
        }
    };


    // Tarjima funksiyasi

    function changeLanguage(lang) {

        const words = translations[lang];

        if (!words) return;

        $('[data-i18n]').each(function () {

            const key = $(this).attr('data-i18n');

            if (words[key]) {
                $(this).html(words[key]);
            }

        });

        $('[data-i18n-placeholder]').each(function () {

            const key = $(this).attr('data-i18n-placeholder');

            if (words[key]) {
                $(this).attr('placeholder', words[key]);
            }

        });

        document.documentElement.lang = lang;

        $('#formMessage').text('');

    }


    $('#language').on('change', function () {

        changeLanguage($(this).val());

    });


    // =========================
    // 2. MOBILE MENU
    // =========================

    $('.menu-toggle').on('click', function () {

        $('.nav-menu').slideToggle(250);

        $(this).find('i').toggleClass('fa-bars fa-xmark');

    });


    $('.nav-menu a').on('click', function () {

        if ($(window).width() <= 768) {

            $('.nav-menu').slideUp(250);

            $('.menu-toggle i')
                .removeClass('fa-xmark')
                .addClass('fa-bars');

        }

    });


    // =========================
    // 3. REGISTER FORM
    // =========================

    $('#registerForm').on('submit', function (event) {

        event.preventDefault();

        const name = $('#fullName').val().trim();

        const phone = $('#phone').val().trim();

        const category = $('#category').val();

        if (name.length < 3) {

            $('#formMessage')
                .css('color', '#ff7676')
                .text("Ism va familiyangizni to‘g‘ri kiriting!");

            return;

        }

        const digits = phone.replace(/\D/g, '');

        if (digits.length < 9) {

            $('#formMessage')
                .css('color', '#ff7676')
                .text("Telefon raqamini to‘g‘ri kiriting!");

            return;

        }

        if (!category) {

            $('#formMessage')
                .css('color', '#ff7676')
                .text("Iltimos, toifani tanlang!");

            return;

        }

        const lang = $('#language').val();

        $('#formMessage')
            .css('color', '#ffc928')
            .text(translations[lang].success);

        console.log("Ariza ma'lumotlari:", {
            name: name,
            phone: phone,
            category: category
        });

        this.reset();

    });


    // =========================
    // 4. SCROLL EFFECT
    // =========================

    $(window).on('scroll', function () {

        if ($(this).scrollTop() > 50) {

            $('.header').css('box-shadow',
                '0 5px 25px rgba(0,0,0,0.3)');

        } else {

            $('.header').css('box-shadow', 'none');

        }

    });


    // Boshlang'ich til
    changeLanguage('uz');

});
