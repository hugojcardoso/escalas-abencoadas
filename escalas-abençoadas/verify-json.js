// Script para verificar a estrutura do JSON
async function verifyJson() {
    console.log('🔍 Iniciando verificação do JSON...\n');

    try {
        const response = await fetch('escalas-abençoadas.json');
        const data = await response.json();

        // Verificar categorias
        const expectedCategories = ['Recepção', 'Sonorização', 'Escada'];
        const actualCategories = Object.keys(data);

        console.log('1. Verificando categorias:');
        console.log('   Esperadas:', expectedCategories.join(', '));
        console.log('   Atuais:', actualCategories.join(', '));

        const hasAllCategories = expectedCategories.every(cat => data.hasOwnProperty(cat));
        console.log('   Status:', hasAllCategories ? '✅ PASS' : '❌ FAIL');

        // Verificar estrutura dos itens
        let allItemsValid = true;
        let totalItems = 0;

        expectedCategories.forEach(category => {
            console.log(`\n2. Verificando categoria "${category}":`);
            if (data[category] && Array.isArray(data[category])) {
                const itemCount = data[category].length;
                console.log(`   Total de itens: ${itemCount}`);

                if (itemCount > 0) {
                    const firstItem = data[category][0];
                    const hasName = firstItem.hasOwnProperty('NOME');
                    const hasDate = firstItem.hasOwnProperty('DATA');

                    console.log('   Estrutura do primeiro item:');
                    console.log(`   - NOME presente: ${hasName}`);
                    console.log(`   - DATA presente: ${hasDate}`);
                    console.log('   Status:', (hasName && hasDate) ? '✅ PASS' : '❌ FAIL');

                    if (hasName && hasDate) {
                        totalItems += itemCount;
                        console.log(`   ✅ ${category} está válido`);
                    } else {
                        allItemsValid = false;
                        console.log(`   ❌ ${category} tem estrutura inválida`);
                    }
                } else {
                    console.log('   ❌ A categoria não tem itens');
                    allItemsValid = false;
                }
            } else {
                console.log('   ❌ Categoria não é um array');
                allItemsValid = false;
            }
        });

        // Verificar nomes
        console.log('\n3. Verificando nomes (apenas primeiro nome):');
        let allNamesValid = true;

        expectedCategories.forEach(category => {
            if (data[category] && Array.isArray(data[category])) {
                data[category].forEach((item, index) => {
                    if (item.NOME) {
                        const parts = item.NOME.split(' ');
                        const isSingleName = parts.length === 1;

                        console.log(`   Item ${index + 1} "${item.NOME}":`);
                        console.log(`   - Qtd partes: ${parts.length}`);
                        console.log('   Status:', isSingleName ? '✅ PASS' : '❌ FAIL');

                        if (!isSingleName) {
                            allNamesValid = false;
                        }
                    }
                });
            }
        });

        // Verificar datas
        console.log('\n4. Verificando datas (sábados e domingos de Janeiro 2027):');
        const dayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
        let allDatesValid = true;

        expectedCategories.forEach(category => {
            if (data[category] && Array.isArray(data[category])) {
                data[category].forEach((item, index) => {
                    if (item.DATA) {
                        const date = new Date(item.DATA);
                        const month = date.getMonth(); // Janeiro é 0
                        const day = date.getDay(); // 0 = domingo, 6 = sábado

                        const isJanuary = month === 0;
                        const isWeekend = day === 0 || day === 6;

                        console.log(`   Item ${index + 1} "${item.DATA}":`);
                        console.log(`   - Mês: ${month + 1} (Janeiro: ${isJanuary ? '✅' : '❌'})`);
                        console.log(`   - Dia da semana: ${dayNames[day]} (Weekend: ${isWeekend ? '✅' : '❌'})`);
                        console.log('   Status:', (isJanuary && isWeekend) ? '✅ PASS' : '❌ FAIL');

                        if (!isJanuary || !isWeekend) {
                            allDatesValid = false;
                        }
                    }
                });
            }
        });

        // Resumo final
        console.log('\n' + '='.repeat(60));
        console.log('📊 RESUMO DOS TESTES:');
        console.log('='.repeat(60));
        console.log(`✅ Categorias: ${hasAllCategories ? 'PASS' : 'FAIL'}`);
        console.log(`✅ Estrutura dos itens: ${allItemsValid ? 'PASS' : 'FAIL'}`);
        console.log(`✅ Nomes apenas primeiro nome: ${allNamesValid ? 'PASS' : 'FAIL'}`);
        console.log(`✅ Datas sábados e domingos de Janeiro 2027: ${allDatesValid ? 'PASS' : 'FAIL'}`);
        console.log(`\n📝 Total de itens verificados: ${totalItems}`);
        console.log('='.repeat(60));

        const allPassed = hasAllCategories && allItemsValid && allNamesValid && allDatesValid;

        if (allPassed) {
            console.log('\n🎉 TODOS OS TESTES PASSARAM! ✨');
        } else {
            console.log('\n⚠️ ALGUNS TESTES FALHARAM, verifique os detalhes acima.');
        }

        return allPassed;

    } catch (error) {
        console.error('❌ Erro ao verificar JSON:', error);
        return false;
    }
}

// Executar a verificação
verifyJson()
    .then(success => {
        if (success) {
            console.log('\n✅ Verificação concluída com sucesso!');
        } else {
            console.log('\n❌ Verificação concluída com falhas!');
        }
    })
    .catch(error => {
        console.error('❌ Erro inesperado:', error);
    });
