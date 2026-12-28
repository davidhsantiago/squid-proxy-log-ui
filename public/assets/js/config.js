window.MOCK_MODE =
    window.location.hostname.endsWith(".github.io") ||
    new URLSearchParams(window.location.search).get("mock") === "true";