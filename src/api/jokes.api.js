const getJokes = async() =>{
    const response = await fetch(`https://api.freeapi.app/api/v1/public/randomJokes`);
    const data = await response.json();
    const jokesData = data
    return data;
}
export default getJokes;