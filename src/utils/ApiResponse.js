class ApiResponse {

    constructor(
        statusCode,
        data,
        message = "success"
    ){
        this.statusCode = statusCode
        this.data = data
        this.message = message

        if (Number(statusCode) < 400) {
            this.success = true
        } else{
            this.success = false
        }
    }
}

export default ApiResponse