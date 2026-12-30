
import { faker } from "@faker-js/faker";
import createJobPayLoad from "../data/createjobpayload.json"


export function generateFakeCreateJobPayload() {
    const fakeIMEI = faker.string.numeric(15);
    const fakeCreateJobPayLoad = {
        ...createJobPayLoad,
        "customer_product": {
            "dop": "2026-06-01T00:00:00.000Z",
            "serial_number": fakeIMEI,
            "imei1": fakeIMEI,
            "imei2": fakeIMEI,
            "popurl": "2026-06-01T00:00:00.000Z",
            "product_id": 3,
            "mst_model_id": 3
        },
        "customer": {
            "first_name": faker.person.firstName(),
            "last_name": faker.person.lastName(),
            "mobile_number": faker.phone.number(),
            "mobile_number_alt": "",
            "email_id": faker.internet.email(),
            "email_id_alt": ""
        }
    }

    return fakeCreateJobPayLoad;
}

