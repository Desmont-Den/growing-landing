import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com/posts";

const headers = {
    "Content-Type": "application/json"
};

const post = {
    title: "Demo",
    body: "Text",
    userId: 1
};

async function demo() {

    // GET — получение записи
    console.log("GET:");
    console.log(await requestJSON(base + "/1"));

    // POST — создание записи
    console.log("POST:");
    console.log(await requestJSON(base, {
        method: "POST",
        headers,
        body: JSON.stringify(post)
    }));

    // PUT — полное обновление записи
    console.log("PUT:");
    console.log(await requestJSON(base + "/1", {
        method: "PUT",
        headers,
        body: JSON.stringify(post)
    }));

    // PATCH — частичное обновление записи
    console.log("PATCH:");
    console.log(await requestJSON(base + "/1", {
        method: "PATCH",
        headers,
        body: JSON.stringify({ title: "New" })
    }));

    // DELETE — удаление записи
    console.log("DELETE:");
    console.log(await requestJSON(base + "/1", {
        method: "DELETE"
    }));
}

demo().catch(console.error);