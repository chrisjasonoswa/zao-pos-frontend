import ZDrawerSreenTitle from "@/components/ui/drawer/ZDrawerSreenTitle";
import ZSafeAreaView from "@/components/ui/view/ZSafeAreaView";
import React from "react";

const General = () => {
  return(
    <ZSafeAreaView>
      <ZDrawerSreenTitle
        title="Shift"
        others={{
          marginBottom: 30,
        }}
      />
    </ZSafeAreaView>
  )
};

export default General;
