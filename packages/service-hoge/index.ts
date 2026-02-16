console.log("Hello via Bun!");
export function hoge() {
    console.log("hoge");
    return "hoge" as const;
}