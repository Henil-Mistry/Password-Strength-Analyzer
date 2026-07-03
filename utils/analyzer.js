function analyzePassword(password) {
    let score = 20;
    const suggestions = [];

    const length = password.length;

    const uppercase = (password.match(/[A-Z]/g) || []).length;
    const lowercase = (password.match(/[a-z]/g) || []).length;
    const numbers = (password.match(/[0-9]/g) || []).length;
    const special = (password.match(/[^A-Za-z0-9]/g) || []).length;

    // Length Check
    if (length < 8) {
        score -= 10;
        suggestions.push("Use at least 8 characters.");
    } else if (length < 10) {
        score -= 1;
        suggestions.push("10 or more characters is recommended.");
    }

    // Uppercase Check
    if (uppercase < 2) {
        score -= 2;
        suggestions.push("Include at least 2 uppercase letters.");
    }

    // Lowercase Check
    if (lowercase < 2) {
        score -= 1;
        suggestions.push("Include at least 2 lowercase letters.");
    }

    // Number Check
    if (numbers < 2) {
        score -= 2;
        suggestions.push("Include at least 2 numbers.");
    }

    // Special Character Check
    if (special < 2) {
        score -= 2;
        suggestions.push("Include at least 2 special characters.");
    }

    // Consecutive Repeated Characters
    if (/(.)\1/.test(password)) {
        score -= 1;
        suggestions.push("Avoid consecutive repeated characters.");
    }

    // Common Sequential Patterns
    const sequences = [
        "123",
        "234",
        "345",
        "456",
        "567",
        "678",
        "789",
        "abc",
        "bcd",
        "cde",
        "def",
        "qwerty",
        "password"
    ];

    const lowerPassword = password.toLowerCase();

    if (sequences.some(seq => lowerPassword.includes(seq))) {
        score -= 2;
        suggestions.push("Avoid predictable sequences or common words.");
    }

    if (score < 0) {
        score = 0;
    }

    let strength;

    if (score >= 18) {
        strength = "Very Strong";
    } else if (score >= 15) {
        strength = "Strong";
    } else if (score >= 11) {
        strength = "Moderate";
    } else if (score >= 6) {
        strength = "Weak";
    } else {
        strength = "Very Weak";
    }

    let complexity;
    let crackTime;

    if (score >= 18) {
        complexity = "Very High";
        crackTime = "Centuries";
    } else if (score >= 15) {
        complexity = "High";
        crackTime = "Several Years";
    } else if (score >= 11) {
        complexity = "Medium";
        crackTime = "Several Months";
    } else if (score >= 6) {
        complexity = "Low";
        crackTime = "Several Days";
    } else {
        complexity = "Needs Immedieate Attention";
        crackTime = "Less than a Minute";
    }

    if (suggestions.length === 0) {
        suggestions.push("Excellent! Your password satisfies all recommended security checks.");
    }

    return {
        score,
        strength,
        complexity,
        crackTime,
        suggestions
    };
}

module.exports = analyzePassword;