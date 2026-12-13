class NetworkError extends Error {
  constructor(errorMsg, response = {}) {
    super(errorMsg);
    this.errorMsg = errorMsg;
    this.errorStatus = response.status;
  }

  checkError() {
    if (this.errorStatus === 200) {
      return "";
    }
    if (this.errorStatus === 404) {
      return "Website Error: Please try again later";
    }
    if (this.errorStatus === 400) {
      return "Location Not Found: No location was found for this query";
    }
    if (this.errorStatus === 408) {
      return "Timed Out: Please check your connection";
    }
    if (this.errorStatus === 429) {
      return "You have reached your request limit for a time period: Please wait and come back later";
    }
    console.error(`Unknown Error: ${this.errorMsg}`);
    return "Unknown Error";
  }
}

export { NetworkError };
