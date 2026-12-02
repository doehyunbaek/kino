export function isCineamoOriginalVersion(showing, cinemaId) {
  if (showing.isOriginalLanguage === true) return true;
  if (cinemaId !== 'cinemaxx' || showing.isDubbed === true) return false;

  // CinemaxX's feed can leave the OV flag false even for original audio.
  // Don't infer an OV label for standard German-language screenings.
  const language = showing.language;
  return Boolean(language && language !== 'deu' && language === showing.originalLanguage);
}
