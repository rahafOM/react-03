import React from 'react'
//الهدف منه انه اضيف تنسيقات استخدمها وين مبدي فالمشروع
function Typo({variant, text}) {
    const Tag = variant // Default to 'p' if no variant is provided
    const styles = {
        h1: {
            fontSize: '2rem', fontWeight: 800 , color: 'blue'},
        h2: {
            fontSize: '1.5rem', fontWeight: 700, color: 'green'},
        p: {
            fontSize: '1rem', fontWeight: 400, color: 'purple'},
    }
  return (
    // Use the appropriate HTML tag based on the variant prop 
    <Tag style={styles[variant]}>
      {text}
    </Tag>
  )
}

export default Typo
