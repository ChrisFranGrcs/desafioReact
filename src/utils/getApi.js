async function getApi(url,setter) {
            const res = await fetch(url);
            const data = await res.json();
            return data;
            }

export default getApi