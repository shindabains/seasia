import "./mdst-platforms.css";

const PLATFORMS = [
  {
    name: "Harmony",
    icon: "/images/casestudies/medical-device-icon14.svg",
    does: "Medication alerting: generates alerts when any assigned patient's medication is due",
    users: "Nurses managing several patients",
    role: "QA across functional, non-functional, UI and database layers",
  },
  {
    name: "Pharmacy Dispensing",
    icon: "/images/casestudies/medical-device-icon15.svg",
    does: "Controls a dispensing machine for strictly controlled drugs; dispenses only against a special prescription, with quantity and code entered at the machine",
    users: "Nurses and pharmacy staff",
    role: "QA of the application standalone and integrated with the machine, across UI, API and database",
  },
  {
    name: "XrayTransfer",
    icon: "/images/casestudies/medical-device-icon16.svg",
    does: "Ingests X-ray data from multiple sources, converts it, and transmits it over TCP to an internal adapter",
    users: "Imaging and clinical systems",
    role: "Designed and built by Seasia, and validated end to end",
  },
  {
    name: "VAMA",
    icon: "/images/casestudies/medical-device-icon17.svg",
    does: "Mobile app for vascular access supply inventory and patient surveys",
    users: "Clinical and supply staff",
    role: "QA for quality, compatibility and reliability, including API and database",
  },
];

export default function MdstPlatforms() {
  return (
    <section className="mdst-platforms" aria-labelledby="mdst-platforms-title">
      <div className="mdst-platforms-inner">
        <h2 id="mdst-platforms-title" className="mdst-platforms-title">
          The Four Platforms
        </h2>
        <p className="mdst-platforms-lead">
          Four distinct clinical workflows, with assurance tailored to each platform&apos;s users, software and device integrations.
        </p>
        <div className="mdst-platforms-scroll">
          <table className="mdst-platforms-table">
            <colgroup>
              <col style={{ width: "22%" }} />
              <col style={{ width: "32%" }} />
              <col style={{ width: "20%" }} />
              <col style={{ width: "26%" }} />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">Platform</th>
                <th scope="col">What it does</th>
                <th scope="col">Who uses it</th>
                <th scope="col">Seasia&apos;s role</th>
              </tr>
            </thead>
            <tbody>
              {PLATFORMS.map((platform) => (
                <tr key={platform.name}>
                  <td className="mdst-platforms-platform">
                    <span className="mdst-platforms-name">
                      <img src={platform.icon} alt="" width={32} height={32} />
                      <span>
                        {platform.name === "Pharmacy Dispensing" ? (
                          <>
                            Pharmacy
                            <br />
                            Dispensing
                          </>
                        ) : (
                          platform.name
                        )}
                      </span>
                    </span>
                  </td>
                  <td>{platform.does}</td>
                  <td>{platform.users}</td>
                  <td className="mdst-platforms-role">{platform.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
