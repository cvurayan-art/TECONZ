"use client"

import * as React from "react"

export function Teconz3DShowcase() {
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 })

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: nx, y: ny })
  }

  const handlePointerLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex h-[360px] w-full max-w-[600px] select-none items-center justify-center sm:h-[440px] lg:h-[500px]"
    >
      {/* Ambient studio radial glow behind the 3D sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-[410px] w-[480px] rounded-full opacity-90 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 52% 45%, rgba(146, 188, 255, 0.56), rgba(206, 224, 255, 0.34) 48%, transparent 74%)",
        }}
      />

      <svg
        viewBox="0 0 640 400"
        className="relative z-10 h-full w-full overflow-visible"
        fill="none"
        aria-label="TC blue dimensional logo"
      >
        <defs>
          {/* ---- User TC blue dimensional logo defs ---- */}
          <linearGradient
            id="tc3d-depth"
            x1="730"
            y1="50"
            x2="855"
            y2="925"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#c5ddff" />
            <stop offset=".28" stopColor="#83b0f1" />
            <stop offset=".51" stopColor="#b9d5fb" />
            <stop offset=".88" stopColor="#78a8ec" />
            <stop offset="1" stopColor="#b3d3fc" />
          </linearGradient>

          <linearGradient
            id="tc3d-tFace"
            x1="310"
            y1="145"
            x2="990"
            y2="570"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#99bbeb" />
            <stop offset=".35" stopColor="#bddbff" />
            <stop offset=".66" stopColor="#a3cafa" />
            <stop offset="1" stopColor="#c8dfff" />
          </linearGradient>

          <radialGradient id="tc3d-tGlow" cx=".82" cy=".20" r=".8">
            <stop stopColor="#d4e6ff" stopOpacity=".8" />
            <stop offset=".55" stopColor="#d8eaff" stopOpacity=".15" />
            <stop offset="1" stopColor="#7ab0f1" stopOpacity=".2" />
          </radialGradient>

          <linearGradient
            id="tc3d-base"
            x1="450"
            y1="770"
            x2="1010"
            y2="450"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6b9fe5" />
            <stop offset=".5" stopColor="#91bdf4" />
            <stop offset="1" stopColor="#bedaff" />
          </linearGradient>

          <linearGradient
            id="tc3d-bevel"
            x1="460"
            y1="860"
            x2="743"
            y2="315"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#d8e9ff" />
            <stop offset=".55" stopColor="#e4efff" />
            <stop offset="1" stopColor="#f3f8ff" />
          </linearGradient>

          <linearGradient
            id="tc3d-inner"
            x1="935"
            y1="332"
            x2="1032"
            y2="646"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#a3c6f5" />
            <stop offset=".48" stopColor="#d0e3ff" />
            <stop offset=".72" stopColor="#c9dffe" />
            <stop offset=".94" stopColor="#98bdef" />
            <stop offset="1" stopColor="#c1dcff" />
          </linearGradient>

          <linearGradient
            id="tc3d-cFace"
            x1="735"
            y1="490"
            x2="1375"
            y2="797"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#84b4f0" />
            <stop offset=".32" stopColor="#a3cafa" />
            <stop offset=".69" stopColor="#d3e4ff" />
            <stop offset="1" stopColor="#c1d8fa" />
          </linearGradient>

          <radialGradient id="tc3d-cGlow" cx=".3" cy=".77" r=".6">
            <stop stopColor="#d8ebff" stopOpacity=".55" />
            <stop offset=".47" stopColor="#d3e6ff" stopOpacity=".12" />
            <stop offset="1" stopColor="#80ace9" stopOpacity=".08" />
          </radialGradient>

          <linearGradient
            id="tc3d-edge"
            x1="500"
            y1="90"
            x2="950"
            y2="940"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#f6fbff" />
            <stop offset=".42" stopColor="#e4f1ff" />
            <stop offset=".8" stopColor="#d8eaff" />
            <stop offset="1" stopColor="#98c1f5" />
          </linearGradient>

          <path
            id="tc3d-t"
            d="
              M118 327
              C122 229 145 178 198 145
              C216 134 236 128 257 126
              L1283 33
              C1346 27 1384 75 1384 157
              L1384 237
              C1384 256 1376 263 1357 265
              L724 299
              C709 300 704 303 696 317
              L389 884
              C384 893 381 895 370 895
              L354 895
              C344 895 340 891 343 877
              L436 343
              C439 327 435 321 423 322
              L131 343
              C120 343 116 338 118 327Z"
          />

          <path
            id="tc3d-c"
            d="
              M1049 310
              C954 318 882 391 868 486
              C857 551 873 603 914 629
              C933 641 950 644 978 642
              L1376 621
              C1388 620 1395 627 1392 648
              L1373 827
              C1369 868 1353 890 1319 894
              L982 912
              C942 915 912 912 880 900
              C753 853 671 733 670 607
              C668 489 721 374 806 320
              C846 308 921 303 1049 310Z"
          />
        </defs>

        {/* ---- TC BLUE DIMENSIONAL LOGO ---- */}
        <g
          style={{
            transform: `translate(${tilt.x * -10}px, ${tilt.y * -7}px)`,
            transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <svg
            x="50"
            y="20"
            width="540"
            height="360"
            viewBox="100 15 1380 920"
            fill="none"
          >
            {/* Extruded body */}
            <g id="extruded-body">
              <path
                fill="url(#tc3d-depth)"
                d="
                  M1283 33
                  C1328 26 1401 52 1428 95
                  C1454 137 1460 191 1463 252
                  C1465 283 1455 297 1433 299
                  L1122 320
                  C1015 326 944 403 939 481
                  C932 556 961 621 1048 637
                  L1376 621
                  C1393 622 1419 631 1440 637
                  C1457 643 1465 652 1463 675
                  L1443 854
                  C1438 902 1412 921 1376 923
                  L980 917 367 907
                  C347 908 338 899 341 882
                  L433 357 179 371
                  C155 373 128 355 118 337
                  L1283 33Z"
              />

              <path
                fill="url(#tc3d-base)"
                d="
                  M810 309
                  C871 290 970 302 1050 310
                  C889 380 803 545 881 714
                  L980 916 396 903 809 316Z"
              />

              <path
                fill="#729fdf"
                opacity=".35"
                d="
                  M396 894
                  C574 887 755 894 979 906
                  L1374 916 1377 923 980 917 367 907Z"
              />
            </g>

            {/* Inner curved wall */}
            <g id="c-inner-wall">
              <path
                fill="url(#tc3d-inner)"
                d="
                  M1049 310
                  L1122 320
                  C1015 326 944 403 939 481
                  C932 556 961 621 1048 637
                  L978 642
                  C950 644 933 641 914 629
                  C873 603 857 551 868 486
                  C882 391 954 318 1049 310Z"
              />
            </g>

            {/* C front surface */}
            <g id="c-front">
              <use href="#tc3d-c" fill="url(#tc3d-cFace)" />
              <use href="#tc3d-c" fill="url(#tc3d-cGlow)" />

              <path
                stroke="url(#tc3d-edge)"
                strokeWidth="3"
                strokeLinecap="round"
                d="
                  M1049 310
                  C954 318 882 391 868 486
                  C857 551 873 603 914 629
                  C933 641 950 644 978 642
                  L1376 621
                  C1388 620 1395 627 1392 648
                  L1373 827
                  C1369 868 1353 890 1319 894
                  L982 912
                  C942 915 912 912 880 900
                  C753 853 671 733 670 607"
              />

              <path
                stroke="#83b0e9"
                strokeOpacity=".5"
                strokeWidth="4"
                d="
                  M1395 642 L1378 828
                  C1373 875 1354 898 1322 901"
              />
            </g>

            {/* T diagonal bevel */}
            <g id="t-diagonal-bevel">
              <path
                fill="url(#tc3d-bevel)"
                d="
                  M724 299 L849 302
                  C823 303 813 308 803 324
                  L415 889
                  C409 898 402 903 392 904
                  L355 903
                  C344 903 339 897 343 877
                  C340 891 344 895 354 895
                  L370 895
                  C381 895 384 893 389 884
                  L696 317
                  C704 303 709 300 724 299Z"
              />
            </g>

            {/* T front surface */}
            <g id="t-front">
              <use href="#tc3d-t" fill="url(#tc3d-tFace)" />
              <use href="#tc3d-t" fill="url(#tc3d-tGlow)" />

              <path
                stroke="url(#tc3d-edge)"
                strokeWidth="3"
                strokeLinejoin="round"
                d="
                  M118 327
                  C122 229 145 178 198 145
                  C216 134 236 128 257 126
                  L1283 33
                  C1346 27 1384 75 1384 157
                  L1384 237
                  C1384 256 1376 263 1357 265
                  L724 299
                  C709 300 704 303 696 317
                  L389 884
                  C384 893 381 895 370 895
                  L354 895"
              />

              <path
                stroke="#ecf6ff"
                strokeWidth="2.5"
                strokeOpacity=".8"
                d="
                  M131 343 L423 322
                  C435 321 439 327 436 343"
              />

              <path
                stroke="#82afe8"
                strokeWidth="3"
                strokeOpacity=".4"
                d="
                  M1298 34
                  C1358 40 1388 86 1388 157
                  L1388 237
                  C1388 256 1380 267 1360 270"
              />
            </g>
          </svg>
        </g>
      </svg>
    </div>
  )
}
