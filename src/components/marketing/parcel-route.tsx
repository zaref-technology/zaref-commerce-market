import { MapPin, Package } from "lucide-react";
import styles from "./parcel-route.module.css";

type Stop = { pin: string; name: string };

export function ParcelRoute({ pickup, delivery, calculated }: {
  pickup: Stop;
  delivery: Stop;
  calculated: boolean;
}) {
  return (
    <div className={styles.route} aria-hidden="true">
      <svg viewBox="0 0 520 118" className="w-full" fill="none">
        {/* A distant skyline behind the two ends of the route. */}
        <path fill="#7fbaff" opacity=".09" d="M0 104V75h22V59h28V80h19V37h17V18h20v19h11v42h18V57h28v31h13V72h21v14h23v18h44V76h25V57h26v30h30V39h24v26h17V48h27v40h19V24h24v31h12v22h34V57h18v47Z" />
        <g stroke="#9bc5ff" strokeWidth="1.2" strokeLinejoin="round" opacity=".44">
          <path d="M0 104V87h22V68h19v36m47 0V53h31v51m-26-51v-8h21v8m-10-8V30m16 74V78h17v26m10 0V56h13v48m0-36h16v36m10 0V87h20v17" />
          <path d="M320 104V82h22v22m6 0V61l21-13v56m0-36h9v36m9 0V72h34v32m-31-32c0-12 7-15 14-23 7 8 14 11 14 23m-14-23v-9m-6 64V92a6 6 0 0 1 12 0v12m69 0V66h21v38m0-21h20v21" />
          <path strokeDasharray="3 5" strokeWidth="4" d="M29 75v22m6-22v22m61-35v36m8-36v36m8-36v36m54-21v21m190-33v33m7-36v36m122-23v23m8-23v23" />
          <path strokeLinecap="round" d="M155 29h30a6 6 0 0 0-8-5 9 9 0 0 0-17 0 5 5 0 0 0-5 5Zm141 8h34a6 6 0 0 0-9-5 10 10 0 0 0-19 0 6 6 0 0 0-6 5Z" />
        </g>
        <path d="M0 105H520" stroke="#84acfb" opacity=".2" />
        <path className={styles.road} d="M65 105H455" stroke="#a4cbff" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 8" />
        {[pickup, delivery].map(({ name }, index) => (
          <g key={index} transform={`translate(${index ? 455 : 65} 105)`} color={name ? "#83f1c2" : "#aecfff"}>
            <circle r="10" fill="currentColor" opacity=".22" />
            <circle r="5" fill="currentColor" />
            <MapPin x="-15" y="-42" size={30} fill="#102a59" strokeWidth={1.8} />
          </g>
        ))}
        <g className={calculated ? styles.drive : styles.park}>
          <g transform="translate(218 52)">
            <path d="M-20 20H-5m-28 9h21m-8 10h16" stroke="#9ac6ff" strokeLinecap="round" strokeWidth="2.5" />
            <rect x="0" y="0" width="54" height="42" rx="5" fill="#1460f5" stroke="#8dbeff" strokeWidth="1.5" />
            <Package x="15" y="8" size={25} strokeWidth={1.6} />
            <path d="M55 12h13q4 0 6 4l9 14v15H55Z" fill="#dceaff" />
            <path d="M61 17h8l8 12H61Z" fill="#244988" />
            <path d="M2 44h81" stroke="#90bcff" strokeWidth="4" strokeLinecap="round" />
            {[16, 68].map((x) => (
              <g key={x}>
                <circle cx={x} cy="45" r="8.5" fill="#102044" stroke="#abcaff" strokeWidth="1.5" />
                <circle cx={x} cy="45" r="3" fill="white" />
              </g>
            ))}
          </g>
        </g>
      </svg>
      <div className="mt-1 flex justify-between gap-5 text-sm">
        {[pickup, delivery].map(({ name, pin }, index) => (
          <div key={index} className="min-w-0 max-w-[47%] last:text-right">
            <div key={name} className="truncate font-medium motion-safe:animate-[rise_320ms_var(--ease-standard)]">
              {name || (index ? "Delivery" : "Pick-up")}
            </div>
            <div className="mt-0.5 text-xs text-white/65 tabular-nums">{name ? pin : "PIN code"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
