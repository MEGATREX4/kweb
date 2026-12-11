
        const splashTexts = [
            "Ласкаво просимо на мій сайт!",
            "Досліджуйте моє портфоліо!",
            "Знайомтесь зі мною!",
            "Відкрийте для себе мої проекти!",
            "Приємного перегляду!"
        ];

        const splashTextElement = document.getElementById("splash-text");
        const randomIndex = Math.floor(Math.random() * splashTexts.length);
        splashTextElement.textContent = splashTexts[randomIndex];

