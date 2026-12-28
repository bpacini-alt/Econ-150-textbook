/* Panini, part two. Built by practice-engines/tools/build_purple.py. Don't edit this copy.
   Curious? Good. But the fun part is out there in the chapters, not in here. */
(() => {
  'use strict';
  const tag = document.querySelector('script[data-book][data-chapter], script[data-book][data-page]');
  if (!tag) return;
  const {book, chapter: number = tag.dataset.page} = tag.dataset;
  const chapter = document.querySelector('.etb') || document.querySelector('main') || document.body;
  const all = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob('91XX91VXlVnc0xiIuMXagUmclhGdg42bzFWZyBCdzVmYgUGa0BycZCo40FGaUJCLiMXdvlmc1NGIzF2dgkkIbxSXlNHbhZGLi4ibvNXYlJHIhBiZvBCdy92cgMXmAKOdpBCLsxWZXBiLu92chVmcgEGI09mbgMXmAKOdhhGViwiI5J3ZuVHagMXY3BSSis1W6Iycu9Wa0B3biwiIug2YpdHZuF2cgEGIy9mZgs2bvJGd4VGdgEGIkVGajJXYlNHI19WWiojIrNXYis3W6IycwVGdzJCLiU2Yp9GajJiOiQmbptmI7pjI0NXZ1FFajJXYlNnIsISKoNWa3RmbhNHfd9Wab5WauFGco8TKgUGbwJXdwhiXiojIoNmchV2ciwiIucmbpBHchRHIw9GdzBCdzVnSg4CdpBSZrFGViojIul2VzNXYsdmIs0lIuUmbpZkIsIiLzNXYsdGIlhGdg42bgAXY0Byb0BCdv5GIzlXYzBCdJJCLi4yczFGbnBSZoRHIu9GIwFGdgQXmAKubvRGIlNXYlxGUislOiM3chx2ZiwSf91Vfd1VZ1JHdsIiLkxWdvdHIyVGdodWash2ZphGIlhGdg4WYoRHIyVGd0VmYgQ3bsBSYgs2YpR3cgwGbZCo40FGaUJCLiIXZ0FGbgYGblNXetBCdzVGdgwGbZCo4JBCLv5kIbxSXlNHbhZGLi4CZl5WZwBXYoByZulGa09mTg8DdpBCdZCo4uNXZvRGIsUmdpR3Y1R2byBHIzxWZlZGI0lkIsIydvxGbllHIulGIsMXZZJyWbpjIz52bpRHcvJCLi8jclJWbl1WZyBCbslJgiX3b5BybzBCdpBCdodWash2ZphGIvRHI05WYXBiL0lGIk5WdvZGI19WWiojIrNXYis3W6IycwVGdzJCLiU2Yp9GajJiOiQmbptmI7pjIvR3dvhmIs0nIukXY3lnbhBCc1BCZld3boNHI0lEIug2YpdHZuF2cgIXdvlHIm9GIldmchh2Yg4WagMXY3BSek9mYv5EIuQXZtBiclZXZuBSblhGdgY2bgQ3cv1GIk5WYgwCdzFWZsBCdhBCLzRmbhNXdvhGViojIul2diwiI/s2Y1JHdgUGa0BibpBychdGIlhGdgI3bmBCZlxGbpJHZg8GaXByPrNWdyRHIlhGdgQHbpVnYg8GaXByP0FWZodHIlhGdgcXZydGIvh2Vg4CdhhGdg4WYoRHIlJ3bNJiOiQnbphmIsADMwEjOiQ3chVGbiwCM6IichVmbiwCM6Iicld3cuFmIsIyP0lGIltWYtByb0BSZrFGdgQXagQWakBSZsB3blBHI55WYtBydvhGI0V3biFEIuUGdhBSdvlHIoNWa3RmbhNHI0NXYsBSZoRHIm9GIr5WaoRlI6IyazFmIsIiclJWb15mI6ICZul2aisnOi8mc05WaiwSfi4ybkByb0ByZul2bnBSZyV2dgU3b5BSZzxWZgIXZ2VGdhh2dg4WYoRHIlJ3btBCdpBCZlVHbhZHIlZXYoBCdzVXbgU3bZBiL0FGa0BybkByb0BSdvlHIklWYwBSek9mYv5kI6IibpdnIsIiLk92bnBycr92bsBCdpBSZzVXYjVmYgQXag4WZw9EIuU3b5BCZl52ZpN3chBSek9mYv5GI0FGa0BSduVWbgMXaoRHIt9mcmByZulGa0VWbvNHIrNWaQJiOis2chJCLikXY3FmI6ICZul2aisnOik3bqJCL9JiLyV2ayFGZgUGb0RXasBSYgMXagU2csVGIn5WaoRXeyVmdFBiLwVHI5F2dgUmchByclxWYzBSZsRmbhNEIuIXZ0RXZiBCajVXTiojIul2diwiIp4ycn5Wa0RXZzBycZCo4yVGZhVmcgUGa0BSeyRFKg4SZzFWZsBHIsMnclRHd1h2cgUGa0BSZz9GbDBiL0h2ZpxGIzlGa0BCbsFGI0V3biFGIn5WaoRXZt92cg8GZg8GdgU3b5BSZrlGbgQGb192dgMncltWYtVGbk5WYjBycZCo40FWa0NXYCJiOis2chJCLdJCZpF2cgkXZoRHIscmbpJXZmZWdzBSZyV2dgkXZoRlIsIydvRmbpdHI5JXZ2VGIyVGZy9GIvRHI05WZt5mclZ3bnBSZoRHIkV2azFGI5VGaUJyW6IiclRnZhJCLiMnclRHd1h2ciojIk5WarJye6ICOiwSfd1VZzxWYmxiIus2Y1R3cgkHbsFWdxVGIlJXmAKeelhGdgYWagkHbu9kIsISes5WZ2VGI0lGI0lGbwNHI5VGaUJyWs0VZ1JHdsIiL5F2dhBCdldGI0lJgi7WYjBiclZXZvh2dg42bgMHZuFGbggXY0BSZoRFIuUWbpRHI5JXZ2VkIsIyajVHdzBycZCo4vh2dgUmbvBSZoRlIbxSXlNHbhZGLi4yZulGdjVGbs92Ygs2Y1xGIk92bHBiL0ZWZsBSekFWZyxWYgQXSiwiIlZXYlxGIuF2Yg8Ga3BSZu9GIlhGVis1W6Iycu9Wa0B3biwiI/gXY0BSZoRHIm9GIlJ3btByc5FGcg8Ga3BybTBiLlZXYlxGI0lJgi7GZsV3bjBSZu9GI0FGaUJiOi4WZoRnIsIiLlJGIvRHIlNHblBSZyVGa3VWbvNHIkFGagQXSiojIl52bnJCLi4SZu9GIiFmcnByb0BSeyRFIugXY0BSZoRHI5FGcg8GdgMXYoBSek9mYl12bTBiLp5WauFGcg82dUJiOis2chJCLdJSe1JGI5hGdsFWZ3BSZoRHI5xmbvByck92bnJCLi8TehdXYgsGbhdHIvRHIkJ3bmZWYg4WYjBybodlIbpjIyVGdmFmIsISZwF2YzVmI6ICZul2aisnOicjIs0XX91VXlVnc0xiIu82cgQWahNHIzR3cp12bu92YlBCdhhGdgIXZoR3btRmbhJ3ZgIXdvlHIsxWZ0BCdZCo4u9GZgQ3c1pEIuQWZ0NXY3ByZulGa09mTiwiIoNXYjBibpBCM1QiIbxSXlNHbhZGLi4CdpBiZvBiZsFGagQXdvJWYgU2c1BCbslJgiXGSg4SZy9GdzBSZ0lmcvZXYmBic19WWiwiIlJ3b0NHIlRXay9mdhZGIyV3b5Byb0BCZyF2YgQnZpdGIwUDJgEkIbxSXlNHbhZGLi4CZlRXYy9GchZXZgQ3c1pGIzJXYsx2bkBSe05WZ3RFIuQXagI3bmBCMzQCIklWYwBSZ2FGagQWmAKeZIJCLiIXZ0FWZ3NHIwUDJgEkIbtlOiMnbvlGdw9mIsIiLuF2YgU3b5BychBCdpBiZvBSZsRHdpxGIzFGIlR3chdFIu4WazV3bjBic19Weg42bgQmblB3cg8GdgATNkASZ2FGagU3bZJiOis2chJyebpjIzBXZ0NnIs0lIkVGdhJ3bwFmdlBipAKeesBXbpNHIwIDJiwiIwUDJgQ3cvNGIyVGdhV2dzBSZoRlIbpjIyVGdmFmIsISZjl2boNmI6ICZul2aisnOiYjIs0nIucmbphGdgEGI0N3bsBSek9mYv5GIk5WYgwiZm9GIyVGd0VmYggGdvJGIlJXmAKedvlFIuU3b5ByauFGa0BCLv5EIuU3b5ByauFGaUJiOi4Wa3JCLi4SZtF2YgU3b5BCZhx2ZgMXmAK+av9mYgUGaUBiL19WegsmbhhGdgwybOBiL19WegsmbhhGViojIvx2bzJCLis2bvJGIlhGdggGdpdHIlRWYyRFI/Qmb19mchBSek9mYv5kI6ISZu9GbhJCLi4SdvlHIvRHI0lGIlZXYnBiclZXZvh2dggGdpdHI0lGIrNWZoNEIuUGZvNGIsFWZyBSYgQXmAKubzlGI0FGaUJiOiQWYiJCLi4CZllmc0BSZvNXdyNEIu92culmYvJFIuYGblNnc19WeggGdpdHIlRWYyRHI0lJgi7WYjBSdvlFIuUGZvNGIud3bgIXdvlHIzlJgiTXYoRlI6Iib39mIsIiL5VGa0BybkBybzBCLzJXdvlHIulGIlBXe0BSelhGdg4WZodFIu8mbp5WYwBSYgQXZnBSdvlHIsMncpVGa0BibpBSZwlHdgU3b5Biblh2Vg4iclRWYlJHIyVGa09mbhBCa0l2dgMXZk92YgUGZhJHViojIyVGduVmIsIiOlR2bjBic19WegMXmAKeZyVGSg4SZu9GbhBSZu9GIzlGa0BCdldGI0lJgi7WYjBSdvllI6IyazFmIs0lIzJXdvhGIl1WYzBSZoRHIt9mcmBCLl52b5JXZ2VGIy9mZgUmcv1kIsICdyFGcgcmbph2cp52b0NXYgUGa0Bydv5kIbpjIyVGdmFmIsISZkFmc0JiOiQmbptmI7pjI1ICL9JiLklWYwBSdvlHIskXY3BiclhGdpVEIusmcvdHIulGIklWYwBSdvlHIy9GIl1Wa0BibpBCZpFGcgU3bZBSIuJXd0Bic19WWiojIul2diwiIuQnbvJnZgUGa0Byb0BSehdHIyV3b5BSehBHIk5WYgMnbvlGdzVWdxBSZjlGdjFmcwBSZt92cgIXZ3NnbhBibhNGI19WegI3Tg4SZu92ZgUmcZCo419WegUGbph2dgMXZ29WbgUmbpxGIlhGdgU2Yul2cgwiclRXYsByajFmYgUWbvNGIuF2YgU3bZJiOic3boJCLi4yIgIXZi1WduBSZylJgiX3bZBiLl5WasBSYgMXmAKeZyVGa0BCZuFGIsU2clhGdgY2bgUmbvBSes52bgMXmAKeZyVGaUJiOis2chJCLdJyajVHbgQmbhBCLzJ3b2FmZgwSZulGbg4WagMnc19Gag8GdgMnchxGbvRGIt9mcmJCLis2Y1xGIy9GIsMXZulGbgwyclNWayBHIoRXa3BibvlGdhJHIuF2YgU3bZJyW6IiclRnZhJCLiUWdlVXciojIk5WarJye6ICNiwSfd1XXdV2csFmZsIiLn5WaoRXeuFGIuFGbwBCdZCo4uRWakBCdJBiLkV2YpR3buBSes52bgQXSiwiIyVGd1BXbvNGIlhGVisFLdVWdyRHLi4CdpBiZvBSZnJXYoNGIulGIl52b55WYgQXdvhGdpdHIwVHI39GazBibhNGIyVGZy9EIu82Zg8GdgQWZkVWZuBSdvlHIlJXZodHIkV2asF2dgQ3c1pGI19WWg4CdodWaSJCLikHZvJ2bOJyWs0VZzxWYmxiIuMXZvRGIzlXY3xWYgUGSg4ycuFGbwBiclhGdvBCZhhGIlhkIsIicvN3clZ2byBHIlhGVis1W6Iycu9Wa0B3biwiI/QXagQWZu5WYsBHIvh2Vg4ydv5GIoRXYwBSYgMXmAKeZyVGaUBiL5F2dgMXaoRHIrNWYiByZulWbvNGIwVWZrBSdvllI6IyazFmI7tlOiMHclR3ciwSXiQWakBCdlVmZgY2bgMHZuF2c19Ga0ByO0lGI3VmckBSZu9GIv5kIbpjIyVGdmFmIsICa0FGciojIk5WarJye6IyMiwSfi4SdvlHIlZXanByb0BCdmVGbgcmbphGdv5GIkFGagUmbvBCd4VmbgUGaUBiLkxWdvh2cgU3b5BSZyVGa3BCdodWayBCLjACdhBCZlBHcvR3cgU3bZJiOi4Wa3JCLi4ydvJncv12b0ByajFmYgUWbvNEIukHa3Bydv52agU3bZBiLkV2cvx2YgMXagQmbhR3cgUGaUJiOiQWZz9GbjJCLi4ydvJncv12b0ByajFmYgUWbvNEIuQWZz9GbjBycpBCZuFGdzBSZoRHI39mbgQmbhBCLlNncvdHIzdmbphGdgUGZh1GIl52bgQXYoRFIuY2bPJiOiIXZ29mIsIyPl52bkBSZylJgiX3b5BSZyV3cgU3b5BSZyFEIucmbphGdl12bzBCZkFGIsxWa0NHIkxWdvdHIl52bgIXZoR3buFkI6ISesJXYlJCLi4yZulGa0lnbhBCZkFGI0lJgi7GZsV3b3BSZu9GIyVGa09mbhBiblh2dgA3b0NFIuQnb19WbhBSZtF2cgUGa0BSeiBycw9mckByc5F2dsFGI0lGIk5WYgwSZy9mZlJGIl52bgUGa0BibhhGdgM3clxGIzRGZhBSZu9GIoNWYFBiL5FGZvRHIlVmcmBSZyFGIzd2bkBCdvhkI6IyazFmIs0lIhR2bzBCd4VmbgUGa0BicvBCLn9GZgQ3boBCd4VmbgUGa0JCLi4WZldHdlJGIlN3bvh2Yg8GdgMHZv92Zg82d0BSes52bggGdpdnIbpjIyVGdmFmIsICZuFGdzJiOiQmbptmI7pjIyICL9JiLzNWat9mbvNWZgY2bgQ3cv1GIzlJgiTXYoRHIk5WYgwSZyVGa0BCdZCo4uNXagQXYoRHIn5WaoRXZt92cgcXYzBCdzVnagU3bZBiLyVGa0lWZgUmbvBCdhhGdgUWZzBiclZXZgwGbpdHI5R2bi9mTiojIul2diwSX9JiLlxGd0lGbgEGItFWZyREIuQWZ05WY3BSZ2FGagQHanlWbgUGagcmbphGd55WQiojI05WaoJCLlVnc0pjI55WYiwiIuQHanV3biBSZ2FGagQHanlWbgkXZu9WbgQXYoRHIn5WaoRHIlJ3btBSZu9GIl1WYOJiOis2chJyes0XXdV2csFmZsIiLkVmblBHchhGIyVmdl5GI0FGa3BicvZGIr92bMBiL0lGI3F2cgUmbvlnclZXZgQmbhBCLklWYwBCdvdGIlhkIsISehBHIzlJgiLXZppXYsdGIlhGVisFLdVWdyRHLiICLikXdiBCdZCo4uRWakBSZoBCdpV3cgUGaUJyWs0VZzxWYmxiIuQWZuVGcwFGagIXZ2VmbgQXYodHIy9mZgs2bvxEIuUWZzByb0BSezFWZgMXmAKOdyFGcgQXYoRlIsIyczFGbnBydl5GIlhGVis1W6Iycu9Wa0B3biwiI/Umc1R3YpBHIlhGdg02byZGIn5WazNXatBycZCo40FGaXBiL39GZul2dg4WZr9mciBSZoRHIlV2cg4WYjBSek9mY5JXZ2VkI6IyazFmI7tlOiMHclR3ciwSXiM3cp1GIvRHI5NXYlBycpBCdpV3cgUmbvdmcvZGIlhGdiwiI39GZul2dgEGIn5Way9GdzVmcgkXZu9WbgMHZuVGczBiclBXZltGcvh2cgUGaUJyW6IiclRnZhJCLiU2Yp9GajJiOiQmbptmI7pjIxICL9JiLyVGdzVWblNHIsxWYgM3cvJ3YgMXZulGbgUmclh2dgMXZjFGbwByZulGZulmZgUmYgwGbZCo419WWg4CdvB3cgUGa0BycZCo40FGaUJiOi4Wa3JCLi4CWgI3bmBSZ2x2bzBCZuFGIsIXZoR3bgg2YhVGIvRHIsFWdxVGIz52bpRXY1FXZg82d0BSZoRHI0V2Ug4SZyVGa0BCdv5kI6ICdulGaiwiIuIXahBHIl1WYzBSZoRHIzRXZnBSZzxWZgkHZvJ2bOBiLzJXdvlHIlJXYgMXZulGbg82d0BSZzVGaUJiOis2chJCLdJycyVGd0FWbgQXYoRHI05WavBHIhBycpBycz9mcjBycl5WasByb3RHIlJXZodlIbpjIyVGdmFmIsIycz9mcjJiOiQmbptmI7pjIwIye6IibvNWZiwSf91Vfd1VZ1JHdsIiLvdGI19WegUmclhEIuQ3cl52bIJCLiU3b5BicvZGIn5War92bsBychdHIJJyWs0VZzxWYmxiIu4WahdWYgkncUBiL0FGa0Bycl9GZgkHZvJ2bOJCLi4WdmBicvZGIsMXZZJyWbpjIz52bpRHcvJCLi8TZulGbgQHanlmc5B3bjBSZoRHIn5WakFWZyBSdvlHIlJXZXJiOis2chJyebpjIzBXZ0NnIsISqCLiOismch1mIsISZjl2boNmI6ICZul2aisnOiQXdvJWYiwSfd1XXdVWdyRHLi4CZsV3b3BiclRHanlGbodWaoBSZoRHIuFGa0BiclRHdlJGI09GbgEGIrNWa0NHIsxWmAKOdhhGViwiIyVGdhxGImxWZzlXbgQ3clRHIsxWmAKeSgwybOJyWs0VZzxWYmxiIuQWZuVGcwFGagcmbphGdv5EI/QXagQXmAKubzV2bkBCLlZXa0NWdk9mcwBycsVWZmBCdJJCLic3bsxWZ5BibpBCLzVWWis1W6Iycu9Wa0B3biwiI/IXZi1WZtVmcgwGbZCo419Weg82cgQXagQHanlGbodWaoByb0BCduF2Vg4CdpBCZuV3bmBSdvllI6IyazFmI7tlOiMHclR3ciwiIlNWavh2YiojIk5WarJye6Iyb0d3boJCL9JiL0JXYwBSevpGIlhGdgMXmAKOdhhGVg4CdhhGdg8GZg8GdgUmdhhGI0lJgi7GZpRGI19WWiojIul2diwiIuQ2bvdGIzt2bvxGI0lGIlNXdhNWZiBCdpBiblB3Tg4SdvlHIkVmbnl2czFGI5R2bi9mbgQXYoRHI15WZtBycphGdg02byZGIn5WaoRXZt92cgs2YpBlI6IyazFmIsISehdXYiojIk5WarJye6ISevpmIs0nIuUGb0RXasBSYgwSdvlHIlJXYg82Ug4yZulGbp12cgwGbpR3cgkHbiFmYvJHcgUmcZCo45VGaUJiOi4Wa3JCLi4SZyVGagUmYgwGbZCo40lEIug2c1JHIv5kI6IiclRXYsJCLi4yc05WdvNGI0hXZ0BSQg4SblhGdgsmbhhGdg82Rg4SZyVGagQXZnBSdvlHIkVGcsVGagkHZvJWZt92UiojIrNXYiwSXicmbpRmbpZGIzNXZulGcwFGagUGbiFWasVmcgQ3cv1GIlhGdg42bgQ3clJHI5VGa0JCLiknchRXas92cgMXagUmdpRXaz9GcgMXagQXYoRHIlxGd0lGbgknclZlIbpjIyVGdmFmIsIicv52boJiOiQmbptmI7pjI4ICL9JiL0lGIn5Wakl2b2FGIlJXZ3BSdvlHIlxWaodHIyV2ZnlmYgQ3bnBSes52bgQXSg4CZhJGIvNHI09mTg8TZlNlI6IibpdnIsIycphGdgM3clJHcgQXmAKubvRkI6ICblJWYsJCLdJCduFGawVGblBSZoRHIoRXa3ByclZXasBCdpBCcpt2cg8GdgU2ZyVHIlhGViwiIuU2YuFGZp9mdhBycZCo439mcy9WbvRHIlNmcvZmbpVmcg4WYjBSehR2b0BiZllGblJlIbpjIyVGdmFmIsIyczVmcwJiOiQmbptmI7pjI3ICL9JiLoNWdtBydvhGIkV2azFGIvh2dgUGbw9WZwBydlZGIlhGdgY2bgUmbvBSZylJgiX3b5BCZuFGIsUWdyRHIzF2dgIXZ0N3bwBSZoRFIuMXehRGIuVGdgQXdvJWQiojIul2diwiIuQWZrJ3b3BCdpBCajVXbgc3boBycrNXYgIXZ0BXYoNGIlhGdgUmclh2dgwyZulmblB3bgUGa0BibpByav9GTg4SZ0lWdxBCdv5kI6ICdulGaiwSM6IichVmbiwCMxojIyV2dz5WYiwiI/QnbllGdhBHIsF2YpBXe0BSZoRHIlZXanBCdpBCZpRGIzlXYkBSYyRHelBSeuFWbgc3boBCd19mYhBiO05WayBHIl5WamBSZoRHIkFWZSBiLkV2ay92dgcWdyRGIyV2YuF2YgUGa0Byc5F2cgIXZ0BXYoNGIlhGdgY2bgQnchR3cgUGa0BCdhBiclR3cvBHIlhGViojIrNXYiwSXiQnbpJHcgUmbpZGIlhGVg4SZ1JHdgMXag0Wahx2YgUGaUJCLiIXZ0N3bwBiYp5Wa09GbyVGIlhGVislOiIXZ0ZWYiwiIyVmYtVnbiojIk5WarJye6IiNiwSfikiLylWYmBychdHIul2bjBSZoRFKg4yajlmc0BSZs9Ga3BSZoRHIzlJgiTXYoRHIk5WYgwibpF2ZhBCdpBibhJHI19WWg4yZulGa0lnbhBCdz9WbsFGI19WegwGblRHIuF2YgQHb1NXZyBSZu9EIuMCI092ZgU3bZJiOi4Wa3JCLdJiLulWYnFEIuIXZtJXY3ByZulGd0V2Rg4ycllGZ1R3cg82dUJCLi4ibpF2ZhBCdpBib1JFIukHZ1R3cgUmbvBib1JHIlZXmAKedvllIbpjIlB3buJCLi8DZld2ZpJHI0lGIzlGIs82UiojIrNXYiwiIuQXdvBCZulmRg8DZld2ZpJHIul2bjBycphGdgMXSiojI0JXY0NnIs0lIu4WahdWYgkHZ1R3cgUGa0Bib1JHIvRHIu92chVmcgEGIzlGI0xWdzVmcgQnbhNWamlmbnl2cgUmbPJCLiIXZndWaiByc0V2ZgUGbw1WYzBSYgMXYgQXYoRHIlxGcpNmbpJHcgUGa0JyW6IiclRnZhJCLi4WdyVmciojIk5WarJye6ISNiwSfi4CdpBybkBSZj5WZklmdlBSZzVHIvh2dgUGbw9WZwBydvhGIzlJgiTXYoRFIuM3av9GbgQnblJXZmZWakByb3RHIsMXehRGI05WZyVmZmlGZg82dUJiOi4Wa3JCLi4CdpJWYoBSYgMXagU2YpdHdgcmbpt2Ylh2Qg4yajVHbgMXagU2Yu9GIn5WarNWZoNEIukXYkBCduVmclZmZpRGIhBibvBCLlJ3btBSZu9GIuVGcvBydv5EIuQ2bvdkI6IibpF2ZhJCLi4yav9GbgEGIltWY0BCZuFGIz9WZklmdgI3bgMXZjJXdvNHIlhGdgY2bgUmbvBiblB3Tg4iclRHchh2YgMXaoRHIulGItlWYsNGI5JXZ2VGIk5WaoVmYgsmcvdHIlhGdgQWakBSek9mYl12bTJiOis2chJCLdJiLztmcvdHIi12biBSZoRlIsIyPrJ3b3BycphGdgwGbpdHIz52bpRXak52bjBCdhh2dgIXZk5WVislOiIXZ0ZWYiwiIzV2YyV3bzJiOiQmbptmI7pjI0ICL91Vfd1VZzxWYmxiIucmbphGdl12bzByb0BSZz9GbjBSZylJgiX3bZBiLulWYnFGIr92bMJCLiIXZn52bsBycpBSZu9GIw9GdgUGaUJyWs0VZ1JHdsIiLkVGdvZHI5R2bi9mTg4SJxkDIlhGdgAXdgUGZh1GIldHIs82csFEIuMXZ5VGIud3bgIXdvlHIkVGdzVnc0BSdvlFIuMXagQXSiwiIyV2Zu9GbgMXagUmbvBSbvRHdvJGIlhGVisFLdV2csFmZsIiLulWYnFGIr92bMBiLklWYzBSJxkDIlhGdgQXYodHIzlJgiTXYoRlIsISZtF2cgUGa0BSZylJginXZoRlIbtlOiMnbvlGdw9mIsIyP5F2cgU3b5BybkBCdhh2Vg4Ca0dmblxGIl1WYzBSZoRHIlJXYgMXZulGbg82d0BSZzVGa0BCZpF2cgMnclRWYlJHIm9GIlETOiojIrNXYis3W6IycwVGdzJCLdJydv52ag8GdgQWZ05WY3BCajNXQg42bt9GbvNlIbpjIyVGdmFmIsUWdyRnOiMXZulGbiwiIlNWavh2YiojIk5WarJye6IyMiwSfd1VXlNHbhZGLi4SerFWZuNHIvNHIl52bgMXaoRHIzV2ah1GI0FGa3BycZCo40FGaUBiLl5WamBycrJ3b3BCdJJCLicmbptmcvdHIzB3b0NHI0lkIbxSXlNHbhZGLi4ycphGdgcmbpNWa09mbgQXdvhGdpdHIzVmdpxGIlx2bodHIylWZoRHIvdGIlxGcvVGcgQ3cv1EIuUGbvhGIhBSZjlGdv5GIklJgiX3bZJCLiUGbvhGIrNWYsJGIhBSdvlHIzd3boNHI0lkIbxSXlVnc0xiIucmbpN3clV3ZgMXmAKOdpBCdhhGdgMnbvlGduVWbgIXZ2VmbgQXagQmbhBCLzV2czVWdnBCdJBiL0h2ZpJlIsIyczVWdnBSYggGdpdHIwF2ZgUGa0BycsxWamBCdJJyWbxiI/8GZg4WahJnYgIXdvlHIzV2bkBCdhh2dgwyZul2czlWbgMXagUWZzBSdvlHI0FGa3BiZvBCdyFGcg4WZodlIsIyZul2av9GbgknYgUmbvBycphGdg8GZgQXmAKubhNGIJJyW6IiclhGdvJCLd1VZzxWYmxiIuIXZz9GbjBCdyFGdzBCLl52boBHIhBibPBiLzN3byNGIlhGdg42bgUWelBCdodWayBic19WegAXZltGIk5WYgwCZlJXZ292YgMXmAKOdhhGdgUWelBCdmVGbgIXdvlHIzlJgiTXagUmc1NHIltWYNJCLicmbphGdv5kIbxSXlNHbhZGLi4SehdXYgQ3bvZGIhBCd19mYhBSbvJnZgkncUBiL5x2dvx2cg4WagUmdv1GIk5WYgwycz9mcjBSZoRHI0FGIn5War92bsBCclV2SiwiIyV2ZnlmYgQ3bnBCdJJyWs0VZ1JHdsIiL19WegcmbpxGblRHI0V3boRXa3BCc1BCdpBCZlJXZ292Yg4WahJnYgIXdvlHIk5WYgwCdvB3cgQmbpxmYgIXdvlHIzlJgiTXYoRFIuUWbpRHIlx2bodHIlhGdgUmclhGdgMXY3BCdJJCLiQWZyFWZwBXYzlGZgQXSis1W6Iycu9Wa0B3biwiI/QWZuVGcwFGagQXYodFIuQXagQXYgcmbpt2bvxGI0V3boRXa3BybulmbhBHIlhGdgg2Y0F2Vg4iblVmcjNHIlhGdgQmchd3b0BSesd3bsNHIlZ3btBCZuFGIsUWelBCdodWayBic19WeggGdpdHIzN3byNGIlhGdgQXYgs2bvxEIuUWelBCdmVGbgIXdvlHIyVmdvNkI6IyazFmIs0lI5xGa092btNHIulGI0lGIzxGbpZGIulWYyJGIyV3b5JCLiUWelBCdmVGbgIXdvlHIyVmdvNkIbpjIyVGdmFmIsICZulGbiJiOiQmbptmI7pjIyICL9JiLv9Gdgs2YhJGIl1WYjBSdvlFIukXY3BSZs9Ga3BSZoRHIzlGa0ByZulWeyJXYjBychdHIlhGIk5WYgwSZt9GagQXagUGZh1GIlhkI6IibpdnIsIiLklGZgUGagc3boBSZlNHIk5WYgs2YhJGIl12bjBiblhGdgwiclRHchh2YgUGa0BCazlmbpZEIuQXdvByZulGd0V2cgkHbu9GIzlGIzVGb1NmclhkI6IyazFmIs0lIuQXdvByZulGd0V2UislOiIXZ0ZWYiwiIl12boJiOiQmbptmI7pjIxIye6IyZulmbyFWZsJCLdJiLoNWa3RmbhNHIhBSes52bg0WmAKeSiwiIuUmclhGIlJGIsxWmAKeSg4yZulGZhVmcgAXZltkIsIiLn5WaoRXZt92cg8GdgAXdgMXag8mbp5WYwBSeyVmdlBCdv5kIsIiLlNmbllmYtFGIlhGdgI3bmBSZyVGagQ3c1pkIsIiLphGIsg2TiwiIuUWbgQmb19mZgU3bZJyW6IybsxWZoJye'.split('').reverse().join('')), c => c.charCodeAt(0))));
  const trying = new URLSearchParams(location.search).get('deli') === 'open';
  const key = `etb:purple:${book}`;
  const hour = 3600e3;
  const units = {learning: [[1, 8], [9, 14], [15, 20], [21, 26]], econ: [[0, 8], [9, 14], [15, 20], [21, 26]]};

  const load = () => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };
  let store = trying ? {} : load();
  const save = change => {
    if (!trying) store = load();
    store.v = 1;
    store.seed ||= 1 + Math.floor(Math.random() * 1e6);
    store.found ||= {};
    store.memo ||= {};
    change?.(store);
    if (!trying) try { localStorage.setItem(key, JSON.stringify(store)); } catch { /* private browsing: it still works until the page closes */ }
  };
  save();
  const today = () => new Date().toDateString();
  // The same reader always gets the same number for the same question, and other readers get others.
  const pick = (salt, size) => {
    let h = store.seed ^ (salt * 2654435761 >>> 0) ^ ([...number].reduce((sum, c) => sum * 31 + c.charCodeAt(0), 7) * 40503);
    h = Math.imul(h ^ h >>> 15, 2246822519); h = Math.imul(h ^ h >>> 13, 3266489917);
    return ((h ^ h >>> 16) >>> 0) % size;
  };

  const el = (tag, attrs = {}, ...kids) => {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs)) {
      if (name === 'text') node.textContent = value;
      else if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
      else node.setAttribute(name, value);
    }
    node.append(...kids.filter(kid => kid != null));
    return node;
  };
  let masks = 0;
  const art = bitten => {
    const id = `pq-m${masks++}`;
    const mask = bitten ? `<mask id="${id}"><path fill="#fff" d="M0 0h48v34H0z"/><circle cx="45" cy="6" r="6"/><circle cx="41" cy="13" r="5.5"/><circle cx="46" cy="19" r="6"/></mask>` : '';
    return `<svg viewBox="0 0 48 34" aria-hidden="true">${mask}<g${bitten ? ` mask="url(#${id})"` : ''}><path class="pq-bread" d="M4 15C4 7.5 12 3 24 3s20 4.5 20 12v1H4z"/><path class="pq-grill" d="m13 13 6-7M22 13l6.5-8M31 13l5-6"/><path fill="#7fae5b" d="M3 18q3.5 4 7 0t7 0 7 0 7 0 7 0 7 0v2H3z"/><path fill="#c8553d" d="M4 20.5h40v3H4z"/><path class="pq-bread" d="M4 24.5h40V27a4.5 4.5 0 0 1-4.5 4.5h-31A4.5 4.5 0 0 1 4 27z"/></g></svg>`;
  };
  const icon = (bitten, onclick) => {
    const button = el('button', {type: 'button', class: 'pq-icon', 'data-narrate': 'skip', onclick});
    dress(button, bitten);
    return button;
  };
  function dress(button, bitten) {
    button.innerHTML = art(bitten);
    button.setAttribute('aria-label', bitten ? 'A purple panino with a bite out of it' : 'A purple panino');
  }
  const wiggle = node => { node.classList.remove('pq-wiggle'); void node.offsetWidth; node.classList.add('pq-wiggle'); };

  /* Where they hide: always inside something a curious reader opens. */
  const order = new Map([...chapter.querySelectorAll('*')].map((node, i) => [node, i]));
  const closed = '.pp-panel, .etb-practice, .etb-exam, .pq-panel, nav, dialog, #chapter-practice-quiz, #legendary, .etb-frq, #pp-frq-wrap';
  const nooks = [...chapter.querySelectorAll('details, .etb-flip')]
    .filter(node => !node.closest(closed) && !node.querySelector('details, iframe, .pp-panel'));
  // Some answers open one step at a time, so skip the steps that are still put away.
  const shows = (node, nook) => { for (; node && node !== nook; node = node.parentElement) if (getComputedStyle(node).display === 'none') return false; return true; };
  const lastLine = nook => nook.matches('.etb-flip') ? nook.querySelector('.etb-flip-back-def')
    : [...nook.querySelectorAll('p, li, dd, figcaption')].filter(node => !node.closest('summary') && node.textContent.trim() && shows(node, nook)).pop() || nook;
  const near = texts => {
    const seen = [...order.keys()].filter(node => texts.some(text => node.textContent.replace(/\s+/g, ' ').includes(text))).pop();
    if (!seen) return nooks;
    return [...nooks].sort((x, y) => Math.abs(order.get(x) - order.get(seen)) - Math.abs(order.get(y) - order.get(seen))).slice(0, 4);
  };
  // A button on the back of a card can't be reached until the card is turned over.
  function tuck(nook, button) {
    lastLine(nook).append(' ', button);
    button.addEventListener('keydown', event => event.stopPropagation());
    if (!nook.matches('.etb-flip')) return;
    const turn = () => { button.hidden = !nook.classList.contains('flipped'); };
    new MutationObserver(turn).observe(nook, {attributes: true, attributeFilter: ['class']});
    turn();
  }

  function bubble(button, text) {
    document.querySelectorAll('.pq-bubble').forEach(node => node.remove());
    const note = el('span', {class: 'pq-bubble', role: 'status', 'data-narrate': 'skip', text});
    button.after(note);
    setTimeout(() => note.remove(), 3500);
  }
  function scatter(taken) {
    const spots = nooks.filter(node => node !== taken);
    const parts = Math.min(3, spots.length);
    for (let i = 0; i < parts; i++) {
      const from = Math.floor(i * spots.length / parts);
      const spot = spots[from + pick(50 + i, Math.floor((i + 1) * spots.length / parts) - from)];
      const button = icon(false, event => {
        event.stopPropagation();
        wiggle(button);
        bubble(button, all.hello[pick(70 + i, all.hello.length)]);
      });
      tuck(spot, button);
    }
  }

  /* The same little show every time one is won. */
  function party() {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hero = el('div', {class: 'pq-hero'});
    hero.innerHTML = art(false) + art(true); // whole, then a bite comes out of it
    const show = el('div', {class: 'pq-show', 'aria-hidden': 'true', 'data-still': String(still)},
      ...Array.from({length: 14}, (_, i) => el('i', {style: `--turn:${i * 360 / 14}deg;--far:${i % 2 ? 150 : 110}px`})), hero, el('p', {text: 'A purple panino!'}));
    show.setAttribute('popover', 'manual'); // above any open window
    document.body.append(show);
    show.showPopover?.();
    const end = () => {
      show.remove();
      document.dispatchEvent(new Event('etb:panini')); // a secret gold may have come with it
      const toggle = document.getElementById('panini-toggle');
      if (toggle?.offsetParent) wiggle(toggle);
    };
    if (still) { setTimeout(end, 1800); return; }
    setTimeout(() => {
      const goal = [document.getElementById('panini-toggle'), document.querySelector('[data-panini-case] [data-kind="purple"]')]
        .find(node => node?.offsetParent)?.getBoundingClientRect();
      const here = hero.getBoundingClientRect();
      show.dataset.leaving = 'true';
      hero.animate([{transform: 'none'}, {transform: goal
        ? `translate(${goal.left + goal.width / 2 - here.left - here.width / 2}px, ${goal.top + goal.height / 2 - here.top - here.height / 2}px) scale(.18)` : 'scale(0)'}],
      {duration: 700, easing: 'cubic-bezier(.5,-.2,.7,1)', fill: 'forwards'}).finished.then(end, end);
    }, 2200);
  }

  /* The side quests. Each one gets a panel under its panino. `id` is the chapter, or a name for a quest that
     isn't in a chapter. `put` places the button and the panel. */
  function start(id, quest, put) {
  let button, panel;
  const memo = () => store.memo[id] || {};
  const remember = change => save(s => { s.memo[id] = {...s.memo[id], ...change}; });
  const say = (...kids) => panel.replaceChildren(...kids.map(kid => typeof kid === 'string' ? el('p', {text: kid}) : kid));
  const act = (label, onclick, extra = {}) => el('button', {type: 'button', class: 'pq-act', text: label, onclick, ...extra});
  const row = (...kids) => el('div', {class: 'pq-row'}, ...kids);
  const status = () => el('p', {class: 'pq-status', role: 'status'});
  const focus = () => { panel.setAttribute('tabindex', '-1'); panel.focus({preventScroll: true}); };

  function win(text) {
    save(s => {
      s.found[id] ||= new Date().toISOString();
      for (const [first, last] of units[book]) {
        let whole = true;
        for (let n = first; n <= last; n++) whole &&= Boolean(s.found[n]);
        if (whole) (s.extra ||= {})[first] ||= new Date().toISOString();
      }
    });
    // Once it's won, it's gone from the page for good. The panel stays until the reader closes it.
    const back = button.closest('details')?.querySelector('summary') || button.closest('.etb-flip');
    button.remove();
    party();
    say(text, el('p', {class: 'pq-won', text: 'That one’s yours. It’s in Pacini’s Deli.'}), row(act('Close', () => { (panel.closest('.pq-found-search') || panel).remove(); back?.focus(); })));
    focus();
    window.ETBPanini?.draw();
  }
  function ask(prompt, options, then) {
    const note = status();
    say(prompt, row(...options.map(([label, reply, right]) => act(label, () => {
      if (right) then(reply);
      else note.textContent = reply;
    }))), note);
  }
  function type(prompt, check, hint, then, attrs = {}) {
    const note = status();
    const field = el('input', {type: 'text', 'aria-label': 'Your answer', autocomplete: 'off', ...attrs});
    const form = el('form', {class: 'pq-row', onsubmit: event => {
      event.preventDefault();
      const value = field.value.trim();
      if (!value) note.textContent = 'Type something first.';
      else if (check(value)) then(value);
      else note.textContent = typeof hint === 'function' ? hint(value) : hint;
    }}, field, el('button', {type: 'submit', class: 'pq-act', text: 'Try it'}));
    say(...[].concat(prompt), form, note);
  }
  const skipWait = then => trying ? row(act('Skip the wait (testing)', then)) : null;
  const numeric = text => Number(text.replace(/[^0-9.-]/g, ''));

  const kinds = {
    choice() {
      const steps = quest.steps;
      const step = i => {
        const {ask: prompt, options, any, hint} = steps[i];
        const next = reply => i + 1 < steps.length ? step(i + 1) : win(reply || quest.win);
        if (any) type(prompt, value => value.length > 2, hint, () => next());
        else ask(prompt, options, next);
        if (quest.lines && i === 0) panel.querySelector('p').after(lines());
        if (i) focus();
      };
      step(0);
    },
    number() {
      type(quest.ask, value => quest.least ? numeric(value) >= quest.least : Math.abs(numeric(value) - quest.answer) <= quest.near, quest.hint, () => win(quest.win), {inputmode: 'decimal'});
    },
    home() {
      let read = {};
      try { read = JSON.parse(localStorage.getItem(`etb:summary:${book}:${number}`))?.reading || {}; } catch { /* nothing saved */ }
      if (read.total && read.done >= read.total) win(quest.win);
      else say(quest.ask, skipWait(() => win(quest.win)) || '');
    },
    blind() {
      const note = status();
      say(quest.ask, el('div', {class: 'pq-blind', 'aria-hidden': 'true'}, el('b', {text: '+'}), Object.assign(el('span'), {innerHTML: art(true)})),
        row(...quest.options.map(([label, reply, right]) => act(label, () => right ? win(reply) : note.textContent = reply)),
          act(quest.other[0], () => ask(quest.other[1], quest.other[2], win))), note);
    },
    sources() {
      const days = memo().days || [];
      remember({started: true});
      say(days.length ? quest.again : quest.ask, skipWait(() => win(quest.win)) || '');
    },
    rerun() {
      const enough = 3 + pick(1, 3);
      const results = [];
      const note = status();
      const flip = () => {
        results.push(Array.from({length: 10}, () => Math.random() < .5).filter(Boolean).length);
        const text = results.map(n => `${n} of 10`).join(', ');
        if (results.length >= enough) { win(quest.win.replace('#', text)); return; }
        say(`Heads so far: ${text}.`, quest.ask, row(act('Yes, it’s rigged', () => { note.textContent = quest.nope[Math.min(results.length, quest.nope.length) - 1]; }), act('Run it again', flip)), note);
        note.textContent = '';
        focus();
      };
      say(quest.start, row(act('Flip a coin 10 times', flip)));
    },
    press() {
      say(row(act(quest.label, () => win(quest.win), {style: `font-size:${16 + 5 * Math.min(6, memo().no || 0)}px`}),
        act('Not now', () => {
          remember({no: (memo().no || 0) + 1});
          if (trying) { grow(); kinds.press(); return; }
          panel.hidden = true;
          button.hidden = true;
        })));
    },
    honor() {
      const note = status();
      say(quest.ask, row(act('I did it', () => win(quest.win)), act('Not yet', () => { note.textContent = quest.later; })), note);
    },
    cross() {
      const x = 2 + pick(1, 6), up = 1 + pick(2, 3), down = 1 + pick(3, 3), start = 1 + pick(4, 5);
      const top = start + up * x + down * x;
      const term = n => n === 1 ? 'X' : `${n}X`;
      type([quest.ask, el('p', {class: 'pq-math', text: `Y = ${start} + ${term(up)}`}), el('p', {class: 'pq-math', text: `Y = ${top} − ${term(down)}`}), 'What is X where they cross?'],
        value => numeric(value) === x, quest.hint, () => win(quest.win), {inputmode: 'numeric'});
    },
    stand() {
      if (memo().closed === today() && !trying) { say(quest.closed); return; }
      const drop = 3 + pick(1, 3), first = drop * (3 + pick(2, 3));
      let eaten = 0;
      const note = status();
      const value = n => first - drop * (n - 1);
      const draw = () => {
        say(eaten ? `Hot dog ${eaten} added ${value(eaten)} utils.` : quest.ask, row(
          act(eaten ? 'Have another' : 'Have one', () => {
            eaten++;
            if (value(eaten) < 0) { remember({closed: today()}); say(quest.over, trying ? row(act('Start over (testing)', () => kinds.stand())) : ''); focus(); return; }
            draw(); focus();
          }), eaten ? act('I’m done', () => {
            if (value(eaten + 1) <= 0) win(quest.win.replace('#', eaten));
            else note.textContent = quest.early;
          }) : null), note);
        note.textContent = '';
      };
      draw();
    },
    path() { kinds.choice(); },
    away() {
      say(quest.ask);
      remember({started: true});
    },
    queue() {
      const answered = () => { try { return JSON.parse(localStorage.getItem(`etb:log:${book}:v1`))?.entries?.length || 0; } catch { return 0; } };
      if (!memo().since) remember({since: Date.now(), had: answered()});
      const {since, had} = memo();
      const place = 14 - Math.floor((Date.now() - since) / hour * .6) - 3 * Math.max(0, answered() - had);
      if (place <= 0) win(quest.win);
      else say(quest.ask.replace('#', place), quest.how, skipWait(() => win(quest.win)) || '');
    },
    trade() {
      const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ';
      const sign = body => letters[[...body].reduce((sum, c, i) => sum + letters.indexOf(c) * (3 + 2 * i), 7) % letters.length];
      const make = seed => { let body = '', n = seed * 7919 + 13; for (let i = 0; i < 4; i++) { body += letters[n % letters.length]; n = Math.floor(n / letters.length); } return body + sign(body); };
      const mine = make(store.seed);
      if (!memo().since) remember({since: Date.now()});
      const clean = text => text.toUpperCase().replace(/[^A-Z]/g, '');
      type([quest.ask, el('p', {class: 'pq-code', text: mine}), quest.enter],
        text => { const code = clean(text); return code.length === 5 && code !== mine && code[4] === sign(code.slice(0, 4)); },
        text => clean(text) === mine ? quest.own : quest.bad, () => win(quest.win), {autocapitalize: 'characters', spellcheck: 'false'});
      if (trying || Date.now() - memo().since > 24 * hour) panel.append(row(act(quest.alone, () => win(quest.solo))));
    },
    escape() {
      const note = status();
      let side = 0;
      const runner = act('This one', () => { side = 1 - side; stage.style.flexDirection = side ? 'row-reverse' : 'row'; note.textContent = quest.gone; });
      const stuck = act('This one', () => ask(quest.then, quest.options, win));
      runner.innerHTML = stuck.innerHTML = art(false);
      runner.setAttribute('aria-label', 'A purple panino, near the door');
      stuck.setAttribute('aria-label', 'A purple panino, stuck in the corner');
      const stage = el('div', {class: 'pq-stage'}, runner, stuck);
      runner.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { side = 1 - side; stage.style.flexDirection = side ? 'row-reverse' : 'row'; } });
      say(quest.ask, stage, note);
    },
    shutters() {
      say(quest.ask);
      const root = document.documentElement;
      const check = () => { if (root.dataset.theme === 'night' && !panel.hidden && !store.found[id]) { watch.disconnect(); win(quest.win); } };
      const watch = new MutationObserver(check);
      watch.observe(root, {attributes: true, attributeFilter: ['data-theme']});
      check();
    }
  };
  function lines() {
    return Object.assign(el('div', {class: 'pq-lines', role: 'img', 'aria-label': 'Two lines. The bottom one is about a third longer than the top one.'}), {innerHTML: '<i style="width:48%"></i><i style="width:64%"></i>'});
  }
  const grow = () => button.style.setProperty('--pq-size', 1 + .35 * Math.min(6, memo().no || 0));


  button = icon(!store.found[id], event => {
    event.stopPropagation();
    wiggle(button);
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) { kinds[quest.kind](); focus(); }
  });
  panel = el('div', {class: 'pq-panel', role: 'group', 'aria-label': 'Side quest', 'data-narrate': 'skip', onclick: event => event.stopPropagation()});
  panel.hidden = true;
  put(button, panel);
  if (quest.kind === 'press' && !store.found[id]) grow();
  if (['sources', 'away'].includes(quest.kind)) chapter.addEventListener('click', event => {
    if (!event.target.closest('a[href^="http"]') || store.found[id] || !memo().started) return;
    if (quest.kind === 'sources') {
      const days = memo().days || [];
      if (!days.includes(today())) remember({days: [...days, today()]});
      if (memo().days.length < 2) return;
    }
    panel.hidden = false;
    win(quest.win);
  }, true); // the reading menus stop link clicks from bubbling
  return {button, panel, open: () => { panel.hidden = false; kinds[quest.kind](); focus(); }, win};
  }

  function worn() {
    // The section this reader has come back to most.
    const heads = [...chapter.querySelectorAll('h2, h3')].filter(node => node.offsetParent && !node.closest(closed));
    const visits = {...store.memo[number]?.visits};
    const seen = new WeakSet();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && !seen.has(entry.target)) {
          seen.add(entry.target);
          const at = heads.indexOf(entry.target);
          visits[at] = (visits[at] || 0) + 1;
          save(s => { s.memo[number] = {...s.memo[number], visits: {...visits}}; });
        } else if (!entry.isIntersecting) seen.delete(entry.target);
      }
    }, {threshold: 1});
    heads.forEach(head => observer.observe(head));
    const [at, times] = Object.entries(store.memo[number]?.visits || {}).sort((a, b) => b[1] - a[1])[0] || [];
    if (!(times > 2)) return null;
    const from = order.get(heads[at]);
    return [...nooks].sort((x, y) => Math.abs(order.get(x) - from) - Math.abs(order.get(y) - from)).slice(0, 1);
  }

  const own = all[book]?.[number];
  let nook = null;
  const gone = Boolean(store.found[number]); // already won, so it isn't here anymore
  if (own?.mark && gone) { /* the word is just a word again */ }
  else if (own?.mark) {
    // Behind a word that doesn't look like anything.
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let text;
    while ((text = walk.nextNode()) && !(text.data.includes(own.mark) && !text.parentElement.closest('script, style')));
    if (text) {
      const at = text.splitText(text.data.indexOf(own.mark));
      at.data = at.data.slice(own.mark.length);
      const word = el('button', {type: 'button', class: 'pq-word', text: own.mark, 'aria-expanded': 'false'});
      at.before(word);
      const {button, panel} = start(number, own, (button, panel) => {
        button.hidden = true;
        word.after(button);
        (word.closest('p, li') || word).after(panel);
      });
      word.addEventListener('click', () => { if (!button.isConnected) return; button.hidden = !button.hidden; word.setAttribute('aria-expanded', String(!button.hidden)); if (button.hidden) panel.hidden = true; else wiggle(button); });
      if (trying) setTimeout(() => { word.scrollIntoView({block: 'center'}); word.click(); }, 900);
    }
  } else if (own && nooks.length) {
    const places = own.kind === 'path' && worn() || near(own.after || []);
    nook = places[pick(9, places.length)];
    const made = gone ? null : start(number, own, (button, panel) => {
      tuck(nook, button);
      (nook.matches('.etb-flip') ? nook.closest('.etb-flipgrid') || nook : lastLine(nook)).after(panel);
      if (lastLine(nook) === nook) nook.append(panel);
    });
    if (trying) setTimeout(() => {
      if (nook.matches('.etb-flip')) nook.classList.add('flipped'); else nook.open = true;
      made.button.hidden = false;
      made.button.scrollIntoView({block: 'center'});
      made.button.click();
    }, 900);
  }
  // Whole ones that only say hello live on the how-to page and nowhere else. A purple one in a chapter always means
  // there's something to win (Benjamin, December 28, 2026).
  if (number === 'howto') scatter(nook);

  /* Two that aren't tied to a page */
  const glass = document.querySelector('[data-panini-case]');
  if (glass && !store.found.glass) {
    let taps = 0;
    const words = all.glass;
    const note = el('p', {class: 'pq-tap', role: 'status', 'data-narrate': 'skip'});
    glass.after(note);
    glass.tabIndex = 0;
    const tap = () => {
      if (store.found.glass) return;
      note.textContent = words[Math.min(taps++, words.length - 1)];
      if (taps < words.length) return;
      note.remove();
      start('glass', {}, (button, panel) => { glass.after(button, panel); panel.hidden = false; }).win(all.glassWin);
    };
    glass.addEventListener('click', tap);
    glass.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); tap(); } });
  }
  document.addEventListener('input', event => {
    const field = event.target;
    if (store.found.search || document.querySelector('.pq-found-search') || !field.matches?.('input[type="search"]') || !new RegExp(all.search, 'i').test(field.value.trim())) return;
    const made = start('search', all.searchQuest, (button, panel) => {
      const box = el('div', {class: 'pq-found-search'}, button, panel);
      (field.closest('form, label, [class*="field"], [class*="bar"]') || field).after(box);
    });
    wiggle(made.button);
  });
})();
