const conversionFactors = {
            length: {
                'Meters (m)': 1,
                'Kilometers (km)': 1000,
                'Centimeters (cm)': 0.01,
                'Millimeters (mm)': 0.001,
                'Feet (ft)': 0.3048,
                'Inches (in)': 0.0254,
                'Yards (yd)': 0.9144,
                'Miles (mi)': 1609.34
            },
            area: {
                'Square Meters (m²)': 1,
                'Square Kilometers (km²)': 1000000,
                'Square Centimeters (cm²)': 0.0001,
                'Hectares (ha)': 10000,
                'Acres (ac)': 4046.86,
                'Square Feet (ft²)': 0.092903,
                'Square Inches (in²)': 0.00064516,
                'Square Miles (mi²)': 2589988
            },
            volume: {
                'Milliliters (ml)': 0.001,
                'Liters (l)': 1,
                'Cubic Meters (m³)': 1000,
                'Cubic Centimeters (cm³)': 0.001,
                'Fluid Ounces (fl oz)': 0.0295735,
                'Cups (cup)': 0.236588,
                'Pints (pt)': 0.473176,
                'Gallons (gal)': 3.78541
            },
            mass: {
                'Milligrams (mg)': 0.000001,
                'Grams (g)': 0.001,
                'Kilograms (kg)': 1,
                'Ounces (oz)': 0.0283495,
                'Pounds (lb)': 0.453592,
                'Metric Tons (t)': 1000,
                'Stones (st)': 6.35029
            },
            currency: {
                'US Dollar (USD)': 1,
                'Euro (EUR)': 0.92,
                'British Pound (GBP)': 0.79,
                'Japanese Yen (JPY)': 151.50,
                'Indian Rupee (INR)': 83.30,
                'Australian Dollar (AUD)': 1.53,
                'Canadian Dollar (CAD)': 1.36,
                'Swiss Franc (CHF)': 0.90
            }
        };

        function convert(type) {
            const fromUnit = document.getElementById(`${type}-from`).value;
            const toUnit = document.getElementById(`${type}-to`).value;
            const value = parseFloat(document.getElementById(`${type}-value`).value);
            const resultElement = document.getElementById(`${type}-result`);

            if (isNaN(value)) {
                resultElement.innerHTML = "Please enter a valid number";
                return;
            }

            let result;
            if (type === 'temperature') {
                result = convertTemperature(value, fromUnit, toUnit);
            } else {
                const fromFactor = conversionFactors[type][fromUnit];
                const toFactor = conversionFactors[type][toUnit];
                if (!fromFactor || !toFactor) {
                    resultElement.innerHTML = "Conversion factor not found";
                    return;
                }
                result = (value * fromFactor) / toFactor;
            }

            resultElement.innerHTML = `Result: ${value} ${fromUnit} = ${result.toLocaleString(undefined, {maximumFractionDigits: 4})} ${toUnit}`;
        }

        function convertTemperature(value, from, to) {
            let celsius;
            if (from.includes('Celsius')) celsius = value;
            else if (from.includes('Fahrenheit')) celsius = (value - 32) * 5 / 9;
            else if (from.includes('Kelvin')) celsius = value - 273.15;

            if (to.includes('Celsius')) return celsius;
            else if (to.includes('Fahrenheit')) return (celsius * 9 / 5) + 32;
            else if (to.includes('Kelvin')) return celsius + 273.15;
            return 0;
        }