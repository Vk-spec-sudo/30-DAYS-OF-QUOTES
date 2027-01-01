
// Shared quote data
// The main quote pages load quotes-data.js separately.

const savedQuotes = {
    get() {
        try {
            return JSON.parse(localStorage.getItem("savedQuotes")) || [];
        } catch {
            return [];
        }
    },

    add(quote) {
        const quotes = this.get();

        if (!quotes.includes(quote)) {
            quotes.push(quote);
            localStorage.setItem("savedQuotes", JSON.stringify(quotes));
        }
    },

    remove(quote) {
        const quotes = this.get().filter(item => item !== quote);
        localStorage.setItem("savedQuotes", JSON.stringify(quotes));
    },

    contains(quote) {
        return this.get().includes(quote);
    }
};

