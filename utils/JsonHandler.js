

export default class JsonHandler{

    static jsonFileHandler(jsonFileName){
        try {
            let jsonString = JSON.stringify(jsonFileName);
            let jsonObject = JSON.parse(jsonString);
            return jsonObject;
        } catch (error) {
            console.error("Error parsing file", error);
            return null;
        }
    }
}