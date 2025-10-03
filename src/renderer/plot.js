export function plot (context, attributes) {
  //根据不同的渲染器进行绘制
  const { data, type, renderer, encodings } = attributes
  switch (renderer) {
    case 'svg':
      //调用svg渲染器进行绘制
      break
    case 'canvas':
      //调用canvas渲染器进行绘制
      break
    case 'rough':
      //调用rough渲染器进行绘制
      break
    default:
      throw new Error(`Unsupported renderer: ${renderer}`)
  }
}

function createSVG (context, data, type, encodings) {
  //根据不同的图表类型进行绘制
  switch (type) {
    case 'bar':
      //调用bar图绘制函数
      break
    case 'line':
      //调用line图绘制函数
      break
    case 'pie':
      //调用pie图绘制函数
      break
    case 'scatter':
      //调用scatter图绘制函数
      break
    case 'radar':
      //调用radar图绘制函数
      break
    default:
      throw new Error(`Unsupported chart type: ${type}`)
  }
}
