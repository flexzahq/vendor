import { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { patientQueueUrl } from "@/lib/doctorCode";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Props = {
  doctorCode: string;
  doctorName: string;
};

export function DoctorQrCard({ doctorCode, doctorName }: Props) {
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const code = doctorCode.trim().toUpperCase();
  const url = code ? patientQueueUrl(code) : "";

  const copy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`);
    } catch {
      toast.error("Could not copy");
    }
  };

  const downloadPng = () => {
    const canvas = canvasWrapRef.current?.querySelector("canvas");
    if (!canvas) {
      toast.error("QR not ready");
      return;
    }
    const link = document.createElement("a");
    link.download = `flexza-${code || "qr"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    toast.success("QR downloaded");
  };

  if (!code) return null;

  return (
    <div className="web-card space-y-3 p-4">
      <div className="flex flex-wrap items-start gap-4">
        <div
          ref={canvasWrapRef}
          className="rounded-lg border border-border/80 bg-white p-2 shadow-sm"
        >
          <QRCodeCanvas value={url} size={132} level="M" includeMargin />
        </div>
        <div className="min-w-[180px] flex-1 space-y-2">
          <div>
            <p className="text-sm font-semibold">{doctorName}</p>
            <p className="mt-1 font-mono text-lg font-bold tracking-[0.2em]">
              {code}
            </p>
          </div>
          <p className="break-all font-mono text-xs text-muted-foreground">
            {url}
          </p>
          <p className="text-xs text-muted-foreground">
            Permanent patient QR — share at reception.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button type="button" variant="secondary" size="sm" onClick={downloadPng}>
              Download QR
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => void copy(url, "Link")}
            >
              Copy link
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => void copy(code, "Code")}
            >
              Copy code
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
