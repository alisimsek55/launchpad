"use client";

import { useEffect, useState } from "react";
import { isTestnet } from "@/config";

/// Indexer verisi beklenirken gösterilir. Testnet demosunun indexer'ı Render'ın ücretsiz planında:
/// 15 dk trafik yoksa uyur, ilk istekte uyanması ~1 dk sürer. Bekleme uzarsa sebebini söyle ki
/// kullanıcı sayfanın bozuk olduğunu düşünmesin.
export function IndexerLoading({ className = "text-sm text-muted" }: { className?: string }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1_000);
    return () => clearInterval(id);
  }, []);

  if (seconds < 3) return <p className={className}>Yükleniyor…</p>;
  return (
    <div className={`${className} space-y-1`}>
      <p>Indexer uyanıyor… ({seconds} sn)</p>
      {isTestnet && (
        <p className="text-xs">
          Demo sunucusu ücretsiz planda; bir süre ziyaret olmayınca uyuyor. İlk açılış 1 dakikaya kadar
          sürebilir, sonrası hızlı.
        </p>
      )}
    </div>
  );
}
