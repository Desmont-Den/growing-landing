
export async function requestJSON(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error("Ошибка загрузки данных: " + response.status);
    }

    return await response.json();
}

export function loadJSON(file) {
    return requestJSON("./data/" + file);
}
