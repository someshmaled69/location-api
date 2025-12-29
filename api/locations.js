export default async function handler(req, res) {
  // YOUR STRUCTURED JSON DATA [code_file:14]
  const structuredData = {
    "AD": {"Country": "Andorra", "Locations": [{"LocationCode": "ALV", "NameWoDiacritics": "Andorra la Vella"}]},
    "IN": {"Country": "India", "Locations": [{"LocationCode": "MAA", "NameWoDiacritics": "Chennai"}, {"LocationCode": "BLR", "NameWoDiacritics": "Bengaluru"}]},
    // ... ADD YOUR FULL JSON HERE (replace this sample)
  };

  const { countryCode, locationCode } = req.query;

  if (countryCode && locationCode) {
    const country = structuredData[countryCode];
    if (country) {
      const location = country.Locations.find(l => l.LocationCode === locationCode);
      if (location) {
        return res.json({
          success: true,
          data: {
            Country: country.Country,
            LocationName: location.NameWoDiacritics,
            LocationCode: locationCode,
            CountryCode: countryCode
          }
        });
      }
    }
    return res.status(404).json({ success: false, error: 'Location not found' });
  }

  if (countryCode) {
    const country = structuredData[countryCode];
    return country ? res.json({ success: true, data: country }) : res.status(404).json({ success: false, error: 'Country not found' });
  }

  res.json({ success: true, totalCountries: Object.keys(structuredData).length });
}
