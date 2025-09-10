import "../../config/i18n";
import AppPage from "./AppPage.jsx";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const AppShell = ({ stateManager }) => {
  const {t, i18n } = useTranslation();
  useEffect(() => {
    const appTitle = t('title');
    document.title = `${appTitle}`;
  }, [t, i18n.language]);
  const [vm, setVM] = useState(stateManager.getRootVM());
  useEffect(() => {
    stateManager.addRootVMChangedListener(setVM);
    return () => stateManager.removeRootVMChangedListener(setVM);
  }, []);

  return i18n.isInitialized ? (
    <>
      <AppPage vm={vm} />
    </>
  ) : (
    <FontAwesomeIcon icon={faSpinner} spin />
  );
};
export default AppShell;
