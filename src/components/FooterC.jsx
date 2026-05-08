const FooterC = function () {
  const annoCorrente = new Date().getFullYear();
  return (
    <div className="text-white text-center">
      <p>{annoCorrente}-EpiWeather</p>
    </div>
  );
};
export default FooterC;
