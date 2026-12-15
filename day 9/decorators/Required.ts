const values = new WeakMap<object, Map<string, any>>();

export function Required(target: any, propertyName: string) {

    Object.defineProperty(target, propertyName, {

        get: function () {
            return values.get(this)?.get(propertyName);
        },

        set: function (newValue: any) {

            if (
                newValue === undefined ||
                newValue === null ||
                newValue === ""
            ) {
                throw new Error(propertyName + " is required");
            }

            let instanceValues = values.get(this);

            if (!instanceValues) {
                instanceValues = new Map();
                values.set(this, instanceValues);
            }

            instanceValues.set(propertyName, newValue);
        },

        enumerable: true,
        configurable: true
    });
}