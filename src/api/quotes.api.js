const getQuotes = async() =>{
    const response = await fetch(`https://api.freeapi.app/api/v1/public/quotes`);
    const data = await response.json();
    return data;
}

export default getQuotes;