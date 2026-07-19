import { useMemo } from "react";
import { Select, Button, Space, Tooltip, Input, App } from "antd";
import {
  CopyOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useTranslation } from "../../../../framework/i18n/useTranslation";
import { useAppearanceStore } from "../store/appearanceStore";
import styles from "./ThemeManagerCard.module.css";

export function ThemeManagerCard() {
  const t = useTranslation();
  const { message, modal } = App.useApp();
  const themes = useAppearanceStore((s) => s.themes);
  const activeThemeId = useAppearanceStore((s) => s.activeThemeId);
  const editing = useAppearanceStore((s) => s.editing);
  const beginEditing = useAppearanceStore((s) => s.beginEditing);
  const applyTheme = useAppearanceStore((s) => s.applyTheme);
  const saveAsTheme = useAppearanceStore((s) => s.saveAsTheme);
  const copyTheme = useAppearanceStore((s) => s.copyTheme);
  const renameTheme = useAppearanceStore((s) => s.renameTheme);
  const deleteTheme = useAppearanceStore((s) => s.deleteTheme);

  const activeTheme = themes.find((p) => p.id === activeThemeId);

  const options = useMemo(() => {
    const builtIn = themes.filter((p) => p.isBuiltIn);
    const user = themes.filter((p) => !p.isBuiltIn);
    return [
      { label: "Built-in", options: builtIn.map((p) => ({ value: p.id, label: p.name })) },
      ...(user.length > 0
        ? [{ label: t("custom"), options: user.map((p) => ({ value: p.id, label: p.name })) }]
        : []),
    ];
  }, [themes, t]);

  const handleSelect = (id: string) => {
    if (id === activeThemeId) return;
    applyTheme(id);
    message.info(t("themeLoaded"));
  };

  const handleSaveAs = () => {
    modal.confirm({
      title: t("saveThemeAs"),
      content: (
        <Input
          id="theme-name-input"
          placeholder={t("themeNamePlaceholder")}
          defaultValue={activeTheme && !activeTheme.isBuiltIn ? activeTheme.name : ""}
        />
      ),
      onOk: () => {
        const input = document.getElementById("theme-name-input") as HTMLInputElement;
        const name = input?.value.trim();
        if (!name) {
          message.error(t("nameRequired"));
          return Promise.reject();
        }
        saveAsTheme(name);
        message.success(t("themeSaved"));
      },
    });
  };

  const handleCopy = () => {
    copyTheme(activeThemeId);
    message.success(t("themeCopied"));
  };

  const handleRename = () => {
    if (!activeTheme || activeTheme.isBuiltIn) return;
    const oldName = activeTheme.name;
    modal.confirm({
      title: t("renameTheme"),
      content: (
        <Input
          id="theme-rename-input"
          placeholder={t("themeNamePlaceholder")}
          defaultValue={oldName}
        />
      ),
      onOk: () => {
        const input = document.getElementById("theme-rename-input") as HTMLInputElement;
        const name = input?.value.trim();
        if (!name) {
          message.error(t("nameRequired"));
          return Promise.reject();
        }
        renameTheme(activeThemeId, name);
        message.success(t("themeRenamed"));
      },
    });
  };

  const handleDelete = () => {
    if (!activeTheme || activeTheme.isBuiltIn) return;
    modal.confirm({
      title: t("deleteThemeConfirm"),
      content: t("deleteThemeWarning"),
      type: "warning",
      onOk: () => {
        deleteTheme(activeThemeId);
        message.success(t("themeDeleted"));
      },
    });
  };

  return (
    <div className={styles.card}>
      <div className={styles.row}>
        <Select
          value={activeThemeId}
          onChange={handleSelect}
          style={{ flex: 1, minWidth: 0 }}
          size="small"
          options={options}
        />
        <Space.Compact size="small">
          {!editing && (
            <Tooltip title={t("edit")}>
              <Button size="small" icon={<EditOutlined />} onClick={beginEditing} />
            </Tooltip>
          )}
          <Tooltip title={t("saveAs")}>
            <Button size="small" icon={<PlusOutlined />} onClick={handleSaveAs} />
          </Tooltip>
          <Tooltip title={t("copy")}>
            <Button size="small" icon={<CopyOutlined />} onClick={handleCopy} />
          </Tooltip>
          {activeTheme && !activeTheme.isBuiltIn && (
            <>
              <Tooltip title={t("rename")}>
                <Button size="small" icon={<EditOutlined />} onClick={handleRename} />
              </Tooltip>
              <Tooltip title={t("delete")}>
                <Button size="small" icon={<DeleteOutlined />} onClick={handleDelete} />
              </Tooltip>
            </>
          )}
        </Space.Compact>
      </div>
    </div>
  );
}
