
    (function() {
      var preconnectOrigins = ["https://cdn.shopify.com"];
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.CrtJ8CbL.js","/cdn/shopifycloud/checkout-web/assets/c1/app.D2KUY9Z7.js","/cdn/shopifycloud/checkout-web/assets/c1/630ba094.BXvB0WVW.js","/cdn/shopifycloud/checkout-web/assets/c1/4509beb0.hfrq2S_F.js","/cdn/shopifycloud/checkout-web/assets/c1/6a2fc6d6.m_keYqhK.js","/cdn/shopifycloud/checkout-web/assets/c1/f025431a.XKyaHtl9.js","/cdn/shopifycloud/checkout-web/assets/c1/6ec9a0fa.obbs_Yua.js","/cdn/shopifycloud/checkout-web/assets/c1/164ad2e3.1h7VWMK6.js","/cdn/shopifycloud/checkout-web/assets/c1/8552d950.B4Tp2EMs.js","/cdn/shopifycloud/checkout-web/assets/c1/f4abf1ad.fhRBRbKX.js","/cdn/shopifycloud/checkout-web/assets/c1/7d6bf786.DwHtvE8x.js","/cdn/shopifycloud/checkout-web/assets/c1/3f26c3ef.CHHLpgkt.js","/cdn/shopifycloud/checkout-web/assets/c1/54acf5b3.Bp1BRheI.js","/cdn/shopifycloud/checkout-web/assets/c1/8d436d3a.B9NZPN8R.js","/cdn/shopifycloud/checkout-web/assets/c1/ebb5ab08.DqtAEbDy.js","/cdn/shopifycloud/checkout-web/assets/c1/0dad2335.CILHiA8w.js","/cdn/shopifycloud/checkout-web/assets/c1/c23acf06.bIWhYHgM.js","/cdn/shopifycloud/checkout-web/assets/c1/fd30e6c0.DgpSEo3p.js","/cdn/shopifycloud/checkout-web/assets/c1/55ee7703.BT7QUYJX.js","/cdn/shopifycloud/checkout-web/assets/c1/d7ef96a6.evMgALpF.js","/cdn/shopifycloud/checkout-web/assets/c1/6f968da7.WDFOEIv5.js","/cdn/shopifycloud/checkout-web/assets/c1/e68ed99d.C8vmtfUe.js","/cdn/shopifycloud/checkout-web/assets/c1/090a396e.C5b3EBvl.js","/cdn/shopifycloud/checkout-web/assets/c1/5082f40e.2k1CMql2.js","/cdn/shopifycloud/checkout-web/assets/c1/1bf0b884.BtqXIKrc.js","/cdn/shopifycloud/checkout-web/assets/c1/bddd747e.4ASTE7tq.js","/cdn/shopifycloud/checkout-web/assets/c1/696a529e.DsCcGSRW.js","/cdn/shopifycloud/checkout-web/assets/c1/65fdefcf.DyOsCd6s.js","/cdn/shopifycloud/checkout-web/assets/c1/edc4824e.DzLz2Sz3.js","/cdn/shopifycloud/checkout-web/assets/c1/9d03edfb.DN5x77Cf.js","/cdn/shopifycloud/checkout-web/assets/c1/4fd33436.CY8vtH9s.js","/cdn/shopifycloud/checkout-web/assets/c1/d044a39a.ClGvAq-Q.js","/cdn/shopifycloud/checkout-web/assets/c1/ee92fb74.fiR2Nrem.js","/cdn/shopifycloud/checkout-web/assets/c1/37a7e47a.BE6cWnYS.js","/cdn/shopifycloud/checkout-web/assets/c1/e27f0ea6.DPa3Z0PO.js","/cdn/shopifycloud/checkout-web/assets/c1/716dded2.BmNTYqRM.js","/cdn/shopifycloud/checkout-web/assets/c1/65c9b392.2LM0bpXO.js","/cdn/shopifycloud/checkout-web/assets/c1/ba4d2b65.yvfq3Kjj.js","/cdn/shopifycloud/checkout-web/assets/c1/cda31f0c.Cxlirxel.js","/cdn/shopifycloud/checkout-web/assets/c1/ce640302.DQ-OIm_J.js","/cdn/shopifycloud/checkout-web/assets/c1/700c1c41.Bk8Y4CIA.js","/cdn/shopifycloud/checkout-web/assets/c1/5f397cb3.DQVb_oJ3.js","/cdn/shopifycloud/checkout-web/assets/c1/fb3bab3b.BLQmNAIS.js","/cdn/shopifycloud/checkout-web/assets/c1/ae5c0940.5I__Y-xW.js","/cdn/shopifycloud/checkout-web/assets/c1/ec2abee1.CxRL1Q9X.js","/cdn/shopifycloud/checkout-web/assets/c1/7c648251.CPQW-lf8.js","/cdn/shopifycloud/checkout-web/assets/c1/37c53aa9.BekrxT7W.js","/cdn/shopifycloud/checkout-web/assets/c1/fe562e5a.Dqlr4h-i.js","/cdn/shopifycloud/checkout-web/assets/c1/aac89a88.B9SBKfRf.js","/cdn/shopifycloud/checkout-web/assets/c1/918d9927.BR6prVPA.js","/cdn/shopifycloud/checkout-web/assets/c1/3a315d95.DMp_PwqS.js","/cdn/shopifycloud/checkout-web/assets/c1/4326e690.wTAi3lK_.js","/cdn/shopifycloud/checkout-web/assets/c1/36a0a38b.Le3C_Kvs.js","/cdn/shopifycloud/checkout-web/assets/c1/04f76e96.BRcUOmGe.js","/cdn/shopifycloud/checkout-web/assets/c1/c7a5da54.DVorlWda.js","/cdn/shopifycloud/checkout-web/assets/c1/e66a7923.CvzJXTWl.js","/cdn/shopifycloud/checkout-web/assets/c1/b8914662.DD5K0Y6N.js","/cdn/shopifycloud/checkout-web/assets/c1/8c58aacb.BLvtwRNU.js","/cdn/shopifycloud/checkout-web/assets/c1/e92d81ec.gmbbmSPp.js","/cdn/shopifycloud/checkout-web/assets/c1/2eb3fbad.CFYz-iRZ.js","/cdn/shopifycloud/checkout-web/assets/c1/b047f8b7.B87bTx8W.js","/cdn/shopifycloud/checkout-web/assets/c1/e5abf828.RE5QtBMm.js","/cdn/shopifycloud/checkout-web/assets/c1/473d7e00.CsHOdHVW.js","/cdn/shopifycloud/checkout-web/assets/c1/7aefefff.BNRqbF4X.js","/cdn/shopifycloud/checkout-web/assets/c1/bc4d4ddb.BZnOnqid.js","/cdn/shopifycloud/checkout-web/assets/c1/bb555281.DyOZQ0CE.js","/cdn/shopifycloud/checkout-web/assets/c1/3729a2a4.D0xuH9eV.js","/cdn/shopifycloud/checkout-web/assets/c1/b8eb83b9.C_zt9-GF.js","/cdn/shopifycloud/checkout-web/assets/c1/8caa624c.B5oDCrZj.js","/cdn/shopifycloud/checkout-web/assets/c1/86763b5c.uoT2cEBL.js","/cdn/shopifycloud/checkout-web/assets/c1/471133e2.BOj7eVw8.js","/cdn/shopifycloud/checkout-web/assets/c1/a0d2634d.iKEJMj1w.js","/cdn/shopifycloud/checkout-web/assets/c1/9c27f772.ClitzDBt.js","/cdn/shopifycloud/checkout-web/assets/c1/8895a58a.Lxa8sqNE.js","/cdn/shopifycloud/checkout-web/assets/c1/37c5363a.BXF3PzOe.js","/cdn/shopifycloud/checkout-web/assets/c1/ae36b99d.D1bcRtA5.js","/cdn/shopifycloud/checkout-web/assets/c1/87b7ed98.DYBhbRJr.js","/cdn/shopifycloud/checkout-web/assets/c1/ffd9d963.C7QbDncb.js","/cdn/shopifycloud/checkout-web/assets/c1/8fdbfe2a.CMwk2IMm.js","/cdn/shopifycloud/checkout-web/assets/c1/c01cbfc5.CsKIMXZl.js","/cdn/shopifycloud/checkout-web/assets/c1/1394ee47.qgt9yKZY.js","/cdn/shopifycloud/checkout-web/assets/c1/9ff77712.CNGuJzV4.js","/cdn/shopifycloud/checkout-web/assets/c1/ee15ad05.kdzEqVJi.js","/cdn/shopifycloud/checkout-web/assets/c1/ea3b54c0.BGnPflSp.js","/cdn/shopifycloud/checkout-web/assets/c1/bf3183f1.D1YW1ja3.js","/cdn/shopifycloud/checkout-web/assets/c1/a69da819.DF3FFBDC.js","/cdn/shopifycloud/checkout-web/assets/c1/7a6899b3.C6AjOokS.js","/cdn/shopifycloud/checkout-web/assets/c1/153c1255.AG2Dx8rl.js","/cdn/shopifycloud/checkout-web/assets/c1/89e651d2.Bqd71iCI.js","/cdn/shopifycloud/checkout-web/assets/c1/7ed20e7a.Dsk4NdUj.js","/cdn/shopifycloud/checkout-web/assets/c1/fec7ae29.CUp1KnT-.js","/cdn/shopifycloud/checkout-web/assets/c1/73b7cb65.CAAvMv3K.js","/cdn/shopifycloud/checkout-web/assets/c1/2e6c3dc6.CcG2Yypn.js","/cdn/shopifycloud/checkout-web/assets/c1/9b9642cb.DSWjmDc9.js","/cdn/shopifycloud/checkout-web/assets/c1/ac0ad997.CWpL8mu9.js","/cdn/shopifycloud/checkout-web/assets/c1/1461d219.DrFhfcOQ.js","/cdn/shopifycloud/checkout-web/assets/c1/62faaa53.DSaxQHcP.js","/cdn/shopifycloud/checkout-web/assets/c1/a6adef29.CMH3EOqu.js","/cdn/shopifycloud/checkout-web/assets/c1/900c08a5.DJkvMl9i.js","/cdn/shopifycloud/checkout-web/assets/c1/7d13a22e.BOvJmjAx.js","/cdn/shopifycloud/checkout-web/assets/c1/25c6917c.CzkQAjb8.js","/cdn/shopifycloud/checkout-web/assets/c1/5c04da38.BtNb-cKq.js","/cdn/shopifycloud/checkout-web/assets/c1/6f7f09c9.ChrxN0ON.js","/cdn/shopifycloud/checkout-web/assets/c1/65a584ec.BnIK8FUL.js","/cdn/shopifycloud/checkout-web/assets/c1/e4d0d673.BwrRibZe.js","/cdn/shopifycloud/checkout-web/assets/c1/dd869f55.B-u_uYx5.js","/cdn/shopifycloud/checkout-web/assets/c1/336cd544.CJY9RRQI.js","/cdn/shopifycloud/checkout-web/assets/c1/4edd9878.BgyHntGS.js","/cdn/shopifycloud/checkout-web/assets/c1/cfb78284.r7h7rlAO.js","/cdn/shopifycloud/checkout-web/assets/c1/49c069b5.DK4_VZsT.js","/cdn/shopifycloud/checkout-web/assets/c1/9e924fd3.CYsTPtXO.js","/cdn/shopifycloud/checkout-web/assets/c1/91acad93.CwSjzX91.js","/cdn/shopifycloud/checkout-web/assets/c1/7e5768e2.eEjIgwAF.js","/cdn/shopifycloud/checkout-web/assets/c1/805d5757.C0KaQkYQ.js","/cdn/shopifycloud/checkout-web/assets/c1/d1036df6.4wXbqc4R.js","/cdn/shopifycloud/checkout-web/assets/c1/a78c7db0.CzBMndiO.js","/cdn/shopifycloud/checkout-web/assets/c1/8588a3d5.4TeLE8y-.js","/cdn/shopifycloud/checkout-web/assets/c1/a861e0de.BYDALikD.js","/cdn/shopifycloud/checkout-web/assets/c1/e8d88827.CJcK5ANh.js","/cdn/shopifycloud/checkout-web/assets/c1/03b719e2.CXFmJQ17.js","/cdn/shopifycloud/checkout-web/assets/c1/b0514f91.D1EfpmFa.js","/cdn/shopifycloud/checkout-web/assets/c1/c709cf00.CGh956F3.js","/cdn/shopifycloud/checkout-web/assets/c1/e8637938.DYIlI6lX.js","/cdn/shopifycloud/checkout-web/assets/c1/c0996b8d.XcApTtjy.js","/cdn/shopifycloud/checkout-web/assets/c1/58bc6174.CUekQtKq.js","/cdn/shopifycloud/checkout-web/assets/c1/a484874c.n_wlsa6P.js","/cdn/shopifycloud/checkout-web/assets/c1/22339e3c.z-Pus_zw.js","/cdn/shopifycloud/checkout-web/assets/c1/ff440a0f.DNtlg__v.js","/cdn/shopifycloud/checkout-web/assets/c1/a8c6aaaf.B34vrw6z.js","/cdn/shopifycloud/checkout-web/assets/c1/49e13471.ZtxY7SSc.js","/cdn/shopifycloud/checkout-web/assets/c1/0308b8bf.CebDRzjL.js","/cdn/shopifycloud/checkout-web/assets/c1/9e53499d.57MP1oT3.js","/cdn/shopifycloud/checkout-web/assets/c1/2a5a4b96.0fGyfLO8.js","/cdn/shopifycloud/checkout-web/assets/c1/21547e57.CV18bL04.js","/cdn/shopifycloud/checkout-web/assets/c1/df887d6e.K-aAF1zh.js","/cdn/shopifycloud/checkout-web/assets/c1/b63adb25.BTpIZz9e.js","/cdn/shopifycloud/checkout-web/assets/c1/90a3c386.Dcbpil7f.js","/cdn/shopifycloud/checkout-web/assets/c1/0325cabe.DxwAyKAN.js","/cdn/shopifycloud/checkout-web/assets/c1/a2a07e15.C1KyDuoA.js","/cdn/shopifycloud/checkout-web/assets/c1/7b7cb3dd.CwJtyGds.js","/cdn/shopifycloud/checkout-web/assets/c1/49849c87.BRK4bPIn.js","/cdn/shopifycloud/checkout-web/assets/c1/500b869d.BTUPetLn.js","/cdn/shopifycloud/checkout-web/assets/c1/65f06f6a.BOr_PksW.js","/cdn/shopifycloud/checkout-web/assets/c1/0b010c2c.DnbtRyb0.js","/cdn/shopifycloud/checkout-web/assets/c1/02b7bfba.D1151nRH.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.CLt33-Nl.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/deferred-boot.CiKZPH06.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.DcwTqWxT.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/3de37f74dc.CqJemQs7.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/b5b284b114.TBwOw5LM.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/931eebebba.CZwDb_Yh.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/54ffa16feb.swcvfQsc.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/cbc60879db.CuRoM9zv.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/5d9ab8d809.DDKt4CSK.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/e57b6006e8.An2hrnXV.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/df4f8789a5.BntSkmG-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/4c3a30450f.O2FMFpaH.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/5931688b89.DeVWcY1c.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/8bbf9fec69.DKuxP_U6.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/22d19df4d9.kivijyjU.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/b595d1e3d2.Bve48mt7.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/90e6665a75.DUuFvlux.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/73a7b22667.CZ2SD3GA.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/849e0b4269.DPVxUNFe.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/efc2c667bc.D1WZIWlh.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/73002eb38b.DiHPWFYq.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/2c175fdde5.CISiw9BQ.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/8e51d90dd8xe1c30c9c.CX86PgtV.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/c762bac971x1c1df7f2.7BiFuqPd.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/215830a74dxad6a7f0d.BOHFoaB6.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/f07fb38117x3b2bf39b.9weSwO-r.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/f07fb38117x5c92a74e.BbxB_6wt.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/f07fb38117xbd3689a1.CY2LO3_C.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/f07fb38117x1b8d75fa.D-hgAUTG.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/f07fb38117xad6a7f0d.DjBsPTjd.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/2977dcb014x7928097c.C-jg9DBG.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/c762bac971xad6a7f0d.C_SmtMdp.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/16516065c6x1c1df7f2.BfIMUlvn.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/a3e3123db1x1c1df7f2.CgYmd19Z.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/a3e3123db1x8f925fb9.D43bgMXg.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/d7405c508dx1c1df7f2.CYNiSQR9.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/16516065c6x4d105293.B65duYEm.css"];
      var fontPreconnectUrls = [];
      var fontPrefetchUrls = [];
      var imgPrefetchUrls = [];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = preconnectOrigins.concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  