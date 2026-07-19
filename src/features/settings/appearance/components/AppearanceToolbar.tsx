import { Button, Space, Tooltip } from "antd";
import { UndoOutlined, RedoOutlined, CheckOutlined, CloseOutlined, ClearOutlined } from "@ant-design/icons";
import { useTranslation } from "../../../../framework/i18n/useTranslation";
import { useAppearanceStore } from "../store/appearanceStore";

export function AppearanceToolbar() {
  const t = useTranslation();
  const editing = useAppearanceStore((s) => s.editing);
  const beginEditing = useAppearanceStore((s) => s.beginEditing);
  const applyDraft = useAppearanceStore((s) => s.applyDraft);
  const cancelEditing = useAppearanceStore((s) => s.cancelEditing);
  const resetAll = useAppearanceStore((s) => s.resetAll);
  const undo = useAppearanceStore((s) => s.undo);
  const redo = useAppearanceStore((s) => s.redo);
  const undoLen = useAppearanceStore((s) => s.undoStack.length);
  const redoLen = useAppearanceStore((s) => s.redoStack.length);

  if (!editing) {
    return (
      <Space>
        <Button size="small" type="primary" onClick={beginEditing}>
          {t("edit")}
        </Button>
      </Space>
    );
  }

  return (
    <Space.Compact>
      <Tooltip title={t("apply")}>
        <Button size="small" type="primary" icon={<CheckOutlined />} onClick={applyDraft} />
      </Tooltip>
      <Tooltip title={t("cancel")}>
        <Button size="small" icon={<CloseOutlined />} onClick={cancelEditing} />
      </Tooltip>
      <Tooltip title={t("undo")}>
        <Button size="small" icon={<UndoOutlined />} disabled={undoLen === 0} onClick={undo} />
      </Tooltip>
      <Tooltip title={t("redo")}>
        <Button size="small" icon={<RedoOutlined />} disabled={redoLen === 0} onClick={redo} />
      </Tooltip>
      <Tooltip title={t("resetAll")}>
        <Button size="small" icon={<ClearOutlined />} onClick={resetAll} />
      </Tooltip>
    </Space.Compact>
  );
}
